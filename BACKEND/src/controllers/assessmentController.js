
const Assessment = require('../models/Assessment')
const Attempt = require('../models/Attempt')

// Remove private answer keys before sending assessments to clients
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

    // Validate basic assessment information
    if (
      typeof title !== 'string' ||
      !title.trim() ||
      typeof skill !== 'string' ||
      !skill.trim() ||
      duration === undefined ||
      !Array.isArray(questions)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid title, skill, duration and questions.',
      })
    }

    if (questions.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'An assessment must contain at least one task.',
      })
    }

    const numericDuration = Number(duration)

    if (!Number.isFinite(numericDuration) || numericDuration < 1) {
      return res.status(400).json({
        success: false,
        message: 'Duration must be at least one minute.',
      })
    }

    // Validate each task and its marks
    for (let index = 0; index < questions.length; index += 1) {
      const question = questions[index]

      if (
        !question ||
        typeof question !== 'object' ||
        Array.isArray(question)
      ) {
        return res.status(400).json({
          success: false,
          message: `Task ${index + 1} contains invalid information.`,
        })
      }

      const marks = Number(question.marks)

      if (
        question.marks === undefined ||
        !Number.isFinite(marks) ||
        marks <= 0
      ) {
        return res.status(400).json({
          success: false,
          message: `Task ${index + 1} must have marks greater than zero.`,
        })
      }
    }

    // Convert marks to numbers and calculate the assessment total
    const validatedQuestions = questions.map((question) => ({
      ...question,
      marks: Number(question.marks),
    }))

    const totalMarks = validatedQuestions.reduce(
      (total, question) => total + question.marks,
      0
    )

    if (status && !['draft', 'published'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Status must be draft or published.',
      })
    }

    // Save the assessment and every task in MongoDB
    const assessment = await Assessment.create({
      facultyId: req.user._id,
      title: title.trim(),
      description: description || '',
      skill: skill.trim(),
      duration: numericDuration,
      totalMarks,
      questions: validatedQuestions,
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
      assessments: assessments.map(removeAnswerKeys),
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
      assessment: removeAnswerKeys(assessment),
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

// Get student attempts for an assessment owned by the logged-in faculty
const getAssessmentAttempts = async (req, res) => {
  try {
    const { id } = req.params

    const assessment = await Assessment.findOne({
      _id: id,
      facultyId: req.user._id,
    }).select('_id title totalMarks')

    if (!assessment) {
      return res.status(404).json({
        success: false,
        message: 'Assessment not found.',
      })
    }

    const attempts = await Attempt.find({
      assessmentId: assessment._id,
    })
      .populate('studentId', 'name email')
      .sort({ createdAt: -1 })

    return res.status(200).json({
      success: true,
      assessment: {
        id: assessment._id,
        title: assessment.title,
        totalMarks: assessment.totalMarks,
      },
      count: attempts.length,
      attempts,
    })
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid assessment ID.',
      })
    }

    console.error('Get assessment attempts error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve assessment attempts.',
    })
  }
}

module.exports = {
  createAssessment,
  getMyAssessments,
  getAssessmentById,
  getAssessmentAttempts,
}
