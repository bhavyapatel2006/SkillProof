
const mongoose = require('mongoose')
const Assessment = require('../models/Assessment')
const Attempt = require('../models/Attempt')

// Start a student assessment attempt
const startAttempt = async (req, res) => {
  try {
    const { shareCode } = req.params

    const assessment = await Assessment.findOne({
      shareCode,
      status: 'published',
    })

    if (!assessment) {
      return res.status(404).json({
        success: false,
        message: 'Assessment not found or is not available.',
      })
    }

    const now = new Date()

    const previousAttempts = await Attempt.countDocuments({
      assessmentId: assessment._id,
      studentId: req.user._id,
    })

    const attemptNumber = previousAttempts + 1

    const expiresAt = new Date(
      now.getTime() + assessment.duration * 60 * 1000
    )

    const attempt = await Attempt.create({
      assessmentId: assessment._id,
      studentId: req.user._id,
      attemptNumber,
      status: 'in-progress',
      startedAt: now,
      expiresAt,
      totalMarks: assessment.totalMarks,
      totalScore: 0,
    })

    // Never expose faculty answer keys to students
    const questions = assessment.questions.map((question) => {
      const data = question.toObject()
      delete data.answerKey
      return data
    })

    return res.status(201).json({
      success: true,
      message: 'Assessment started successfully.',
      attempt: {
        id: attempt._id,
        assessmentId: assessment._id,
        attemptNumber: attempt.attemptNumber,
        title: assessment.title,
        skill: assessment.skill,
        duration: assessment.duration,
        totalMarks: assessment.totalMarks,
        startedAt: attempt.startedAt,
        expiresAt: attempt.expiresAt,
        status: attempt.status,
        questions,
      },
    })
  } catch (error) {
    console.error('Start attempt error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to start assessment.',
    })
  }
}

// Submit student answers
const submitAttempt = async (req, res) => {
  try {
    const { attemptId } = req.params
    const { answers } = req.body

    if (!mongoose.Types.ObjectId.isValid(attemptId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid attempt ID.',
      })
    }

    if (!Array.isArray(answers)) {
      return res.status(400).json({
        success: false,
        message: 'Answers must be provided as an array.',
      })
    }

    const attempt = await Attempt.findOne({
      _id: attemptId,
      studentId: req.user._id,
    })

    if (!attempt) {
      return res.status(404).json({
        success: false,
        message: 'Assessment attempt not found.',
      })
    }

    if (attempt.status !== 'in-progress') {
      return res.status(400).json({
        success: false,
        message: 'This assessment attempt has already been submitted.',
      })
    }

    const now = new Date()

    const assessment = await Assessment.findById(attempt.assessmentId)

    if (!assessment) {
      return res.status(404).json({
        success: false,
        message: 'Associated assessment not found.',
      })
    }

    const expired = attempt.expiresAt && now > attempt.expiresAt

    const validQuestions = new Map(
      assessment.questions.map((question) => [
        question._id.toString(),
        question,
      ])
    )

    const submittedAnswers = new Map()

    for (const answer of answers) {
      if (
        !answer ||
        !mongoose.Types.ObjectId.isValid(answer.questionId)
      ) {
        return res.status(400).json({
          success: false,
          message: 'An answer contains an invalid question ID.',
        })
      }

      const questionId = answer.questionId.toString()

      if (!validQuestions.has(questionId)) {
        return res.status(400).json({
          success: false,
          message: 'An answer belongs to another assessment.',
        })
      }

      if (submittedAnswers.has(questionId)) {
        return res.status(400).json({
          success: false,
          message: 'Duplicate answers for the same question are not allowed.',
        })
      }

      if (
        answer.answerText !== undefined &&
        typeof answer.answerText !== 'string'
      ) {
        return res.status(400).json({
          success: false,
          message: 'Answer text must be a string.',
        })
      }

      if (
        answer.code !== undefined &&
        typeof answer.code !== 'string'
      ) {
        return res.status(400).json({
          success: false,
          message: 'Submitted code must be a string.',
        })
      }

      if (
        answer.language !== undefined &&
        typeof answer.language !== 'string'
      ) {
        return res.status(400).json({
          success: false,
          message: 'Programming language must be a string.',
        })
      }

      submittedAnswers.set(questionId, answer)
    }

    const finalAnswers = assessment.questions.map((question) => {
      const questionId = question._id.toString()
      const answer = submittedAnswers.get(questionId)

      return {
        questionId: question._id,
        answerText:
          answer && typeof answer.answerText === 'string'
            ? answer.answerText
            : '',
        code:
          answer && typeof answer.code === 'string'
            ? answer.code
            : '',
        language:
          answer && typeof answer.language === 'string'
            ? answer.language
            : '',
        executionOutput: '',
        marksAwarded: 0,
        feedback: '',
        evaluated: false,
      }
    })

    attempt.answers = finalAnswers
    attempt.status = expired ? 'auto-submitted' : 'submitted'
    attempt.submittedAt = now
    attempt.totalScore = 0

    await attempt.save()

    return res.status(200).json({
      success: true,
      message: expired
        ? 'Assessment was automatically submitted after the time limit.'
        : 'Assessment submitted successfully. Your answers are awaiting evaluation.',
      attempt: {
        id: attempt._id,
        status: attempt.status,
        submittedAt: attempt.submittedAt,
        answerCount: attempt.answers.length,
        totalMarks: attempt.totalMarks,
        totalScore: attempt.totalScore,
        evaluationStatus: 'pending',
      },
    })
  } catch (error) {
    console.error('Submit attempt error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to submit assessment.',
    })
  }
}

// Get attempts belonging to the logged-in student
const getMyAttempts = async (req, res) => {
  try {
    const attempts = await Attempt.find({
      studentId: req.user._id,
    })
      .populate('assessmentId', 'title skill duration totalMarks')
      .sort({ createdAt: -1 })

    return res.status(200).json({
      success: true,
      count: attempts.length,
      attempts,
    })
  } catch (error) {
    console.error('Get student attempts error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve student attempts.',
    })
  }
}

// Get one individual attempt result for the logged-in student
const getAttemptResult = async (req, res) => {
  try {
    const { attemptId } = req.params

    if (!mongoose.Types.ObjectId.isValid(attemptId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid attempt ID.',
      })
    }

    const attempt = await Attempt.findOne({
      _id: attemptId,
      studentId: req.user._id,
    }).populate(
      'assessmentId',
      'title description skill duration totalMarks'
    )

    if (!attempt) {
      return res.status(404).json({
        success: false,
        message: 'Assessment attempt not found.',
      })
    }

    return res.status(200).json({
      success: true,
      message:
        attempt.status === 'evaluated'
          ? 'Attempt result retrieved successfully.'
          : 'Your submission is awaiting faculty evaluation.',
      result: attempt,
    })
  } catch (error) {
    console.error('Get attempt result error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve attempt result.',
    })
  }
}

module.exports = {
  startAttempt,
  submitAttempt,
  getMyAttempts,
  getAttemptResult,
}
