
const mongoose = require('mongoose')
const Attempt = require('../models/Attempt')
const Assessment = require('../models/Assessment')
const ViolationLog = require('../models/ViolationLog')

const ALLOWED_EVENTS = [
  'tab-switch',
  'copy',
  'cut',
  'paste',
  'context-menu',
  'fullscreen-exit',
  'other',
]

// Student records a security violation
const logViolation = async (req, res) => {
  try {
    const { attemptId } = req.params
    const { eventType, details, metadata } = req.body

    if (!mongoose.Types.ObjectId.isValid(attemptId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid attempt ID.',
      })
    }

    if (!ALLOWED_EVENTS.includes(eventType)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid security event type.',
      })
    }

    const attempt = await Attempt.findOne({
      _id: attemptId,
      studentId: req.user._id,
      status: 'in-progress',
    })

    if (!attempt) {
      return res.status(404).json({
        success: false,
        message: 'Active assessment attempt not found.',
      })
    }

    const assessment = await Assessment.findOne({
      _id: attempt.assessmentId,
      status: 'published',
    })

    if (!assessment) {
      return res.status(404).json({
        success: false,
        message: 'Assessment not found.',
      })
    }

    // Only log violations when the faculty enabled security monitoring
    const settings = assessment.securitySettings || {}

    const monitoringEnabled =
      settings.disableCopyPaste ||
      settings.tabSwitchWarning ||
      settings.autoSubmitAfterViolations

    if (!monitoringEnabled) {
      return res.status(400).json({
        success: false,
        message: 'Security monitoring is not enabled for this assessment.',
      })
    }

    const violation = await ViolationLog.create({
      assessmentId: assessment._id,
      attemptId: attempt._id,
      studentId: req.user._id,
      eventType,
      details: typeof details === 'string' ? details : '',
      metadata:
        metadata && typeof metadata === 'object' && !Array.isArray(metadata)
          ? metadata
          : {},
      occurredAt: new Date(),
    })

    return res.status(201).json({
      success: true,
      message: 'Security event recorded.',
      violation: {
        id: violation._id,
        eventType: violation.eventType,
        occurredAt: violation.occurredAt,
      },
    })
  } catch (error) {
    console.error('Log violation error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to record security event.',
    })
  }
}

// Faculty retrieves security violations for a candidate attempt
const getAttemptViolations = async (req, res) => {
  try {
    const { assessmentId, attemptId } = req.params

    if (
      !mongoose.Types.ObjectId.isValid(assessmentId) ||
      !mongoose.Types.ObjectId.isValid(attemptId)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Invalid assessment or attempt ID.',
      })
    }

    const assessment = await Assessment.findOne({
      _id: assessmentId,
      facultyId: req.user._id,
    })

    if (!assessment) {
      return res.status(404).json({
        success: false,
        message: 'Assessment not found.',
      })
    }

    const attempt = await Attempt.findOne({
      _id: attemptId,
      assessmentId: assessment._id,
    })

    if (!attempt) {
      return res.status(404).json({
        success: false,
        message: 'Candidate attempt not found.',
      })
    }

    const violations = await ViolationLog.find({
      assessmentId: assessment._id,
      attemptId: attempt._id,
    }).sort({ occurredAt: 1 })

    return res.status(200).json({
      success: true,
      count: violations.length,
      violations,
    })
  } catch (error) {
    console.error('Get violations error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve security violations.',
    })
  }
}

module.exports = {
  logViolation,
  getAttemptViolations,
}
