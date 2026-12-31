
const mongoose = require('mongoose')
const Assessment = require('../models/Assessment')
const Attempt = require('../models/Attempt')

// Faculty evaluates a student's submitted assessment
const evaluateAttempt = async (req, res) => {
  try {
    const { assessmentId, attemptId } = req.params
    const { answers, facultyFeedback = '' } = req.body

    if (
      !mongoose.Types.ObjectId.isValid(assessmentId) ||
      !mongoose.Types.ObjectId.isValid(attemptId)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Invalid assessment or attempt ID.',
      })
    }

    if (!Array.isArray(answers)) {
      return res.status(400).json({
        success: false,
        message: 'Evaluation answers must be provided as an array.',
      })
    }

    if (typeof facultyFeedback !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'Faculty feedback must be text.',
      })
    }

    // Confirm that the assessment belongs to this faculty member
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

    // Find the candidate's attempt for this assessment
    const attempt = await Attempt.findOne({
      _id: attemptId,
      assessmentId: assessment._id,
    })

    if (!attempt) {
      return res.status(404).json({
        success: false,
        message: 'Student attempt not found.',
      })
    }

    if (!['submitted', 'auto-submitted'].includes(attempt.status)) {
      return res.status(400).json({
        success: false,
        message: 'Only submitted attempts can be evaluated.',
      })
    }

    const questionMap = new Map(
      assessment.questions.map((question) => [
        question._id.toString(),
        question,
      ])
    )

    const evaluationMap = new Map()

    for (const item of answers) {
      if (
        !item ||
        !mongoose.Types.ObjectId.isValid(item.questionId)
      ) {
        return res.status(400).json({
          success: false,
          message: 'An evaluation contains an invalid question ID.',
        })
      }

      const questionId = item.questionId.toString()
      const question = questionMap.get(questionId)

      if (!question) {
        return res.status(400).json({
          success: false,
          message: 'An evaluation question does not belong to this assessment.',
        })
      }

      if (evaluationMap.has(questionId)) {
        return res.status(400).json({
          success: false,
          message: 'Duplicate evaluation for a question.',
        })
      }

      const marksAwarded = Number(item.marksAwarded)

      if (
        item.marksAwarded === undefined ||
        !Number.isFinite(marksAwarded) ||
        marksAwarded < 0 ||
        marksAwarded > question.marks
      ) {
        return res.status(400).json({
          success: false,
          message: `Marks for task "${question.title}" must be between 0 and ${question.marks}.`,
        })
      }

      if (
        item.feedback !== undefined &&
        typeof item.feedback !== 'string'
      ) {
        return res.status(400).json({
          success: false,
          message: 'Task feedback must be text.',
        })
      }

      evaluationMap.set(questionId, {
        marksAwarded,
        feedback: item.feedback || '',
      })
    }

    // Every stored answer must be evaluated
    if (evaluationMap.size !== attempt.answers.length) {
      return res.status(400).json({
        success: false,
        message: 'Please provide an evaluation for every submitted task.',
      })
    }

    let totalScore = 0

    for (const answer of attempt.answers) {
      const questionId = answer.questionId.toString()
      const evaluation = evaluationMap.get(questionId)

      if (!evaluation) {
        return res.status(400).json({
          success: false,
          message: 'An evaluation is missing for a submitted task.',
        })
      }

      answer.marksAwarded = evaluation.marksAwarded
      answer.feedback = evaluation.feedback
      answer.evaluated = true

      totalScore += evaluation.marksAwarded
    }

    const percentage =
      attempt.totalMarks > 0
        ? Number(((totalScore / attempt.totalMarks) * 100).toFixed(2))
        : 0

    attempt.totalScore = totalScore
    attempt.percentage = percentage
    attempt.facultyFeedback = facultyFeedback
    attempt.status = 'evaluated'
    attempt.evaluatedAt = new Date()

    await attempt.save()

    return res.status(200).json({
      success: true,
      message: 'Assessment evaluated successfully.',
      result: {
        attemptId: attempt._id,
        studentId: attempt.studentId,
        status: attempt.status,
        totalScore,
        totalMarks: attempt.totalMarks,
        percentage,
        facultyFeedback: attempt.facultyFeedback,
        evaluatedAt: attempt.evaluatedAt,
        answers: attempt.answers,
      },
    })
  } catch (error) {
    console.error('Evaluate attempt error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to evaluate assessment attempt.',
    })
  }
}

module.exports = {
  evaluateAttempt,
}
