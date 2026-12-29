
const Assessment = require('../models/Assessment')

// Remove private answer keys before sending an assessment to the client
const removeAnswerKeys = (assessment) => {
  const data = assessment.toObject()

  if (Array.isArray(data.questions)) {
    data.questions = data.questions.map((question) => {
      delete question.answerKey
      return question
    })
  }

  return data
}

// Create an assessment (Faculty only)
const createAssessment = async (req, res) => {
  try {
    const {
      title,
      description,
      skill,
      duration,
      questions,
      status,
      securitySettings,
    } = req.body

    if (!title || !skill || !duration || !Array.isArray(questions)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide title, skill, duration and questions.',
      })
    }

    if (questions.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'An assessment must contain at least one question.',
      })
    }

    if (!Number.isFinite(Number(duration)) || Number(duration) < 1) {
      return res.status(400).json({
        success: false,
        message: 'Duration must be at least one minute.',
      })
    }

    const totalMarks = questions.reduce(
      (total, question) => total + Number(question.marks || 0),
      0
    )

    if (totalMarks <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Questions must have valid marks greater than zero.',
      })
    }

    if (status && !['draft', 'published'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Status must be draft or published.',
      })
    }

    const assessment = await Assessment.create({
      facultyId: req.user._id,
      title: title.trim(),
      description: description || '',
      skill,
      duration: Number(duration),
      totalMarks,
      questions,
      status: status || 'draft',
      securitySettings: securitySettings || {},
    })

    return res.status(201).json({
      success: true,
      message: 'Assessment created successfully.',
      assessment: removeAnswerKeys(assessment),
    })
  } catch (error) {
    console.error('Create assessment error:', error.message)

    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: error.message,
      })
    }

    return res.status(500).json({
      success: false,
      message: 'Unable to create assessment.',
    })
  }
}

// Get assessments created by the logged-in faculty member
const getMyAssessments = async (req, res) => {
  try {
    const assessments = await Assessment.find({
      facultyId: req.user._id,
    }).sort({ createdAt: -1 })

    return res.status(200).json({
      success: true,
      count: assessments.length,
      assessments,
    })
  } catch (error) {
    console.error('Get faculty assessments error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve assessments.',
    })
  }
}

// Get one assessment owned by the logged-in faculty member
const getAssessmentById = async (req, res) => {
  try {
    const assessment = await Assessment.findOne({
      _id: req.params.id,
      facultyId: req.user._id,
    })

    if (!assessment) {
      return res.status(404).json({
        success: false,
        message: 'Assessment not found.',
      })
    }

    return res.status(200).json({
      success: true,
      assessment,
    })
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid assessment ID.',
      })
    }

    console.error('Get assessment error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve assessment.',
    })
  }
}

module.exports = {
  createAssessment,
  getMyAssessments,
  getAssessmentById,
}
