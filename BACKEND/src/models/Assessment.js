
const mongoose = require('mongoose')
const crypto = require('crypto')

// Questions belonging to an assessment
const questionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    instructions: {
      type: String,
      required: true,
    },

    skill: {
      type: String,
      required: true,
      enum: [
        'C Programming',
        'C++ Programming',
        'Java Programming',
        'Python Programming',
        'JavaScript',
        'Web Development',
        'Cybersecurity',
        'Data Analysis',
      ],
    },

    questionType: {
      type: String,
      enum: [
        'programming',
        'web-development',
        'cybersecurity',
        'data-analysis',
        'practical',
      ],
      required: true,
    },

    marks: {
      type: Number,
      required: true,
      min: 0,
    },

    difficulty: {
      type: String,
      enum: ['easy', 'medium', 'hard'],
      default: 'medium',
    },

    starterCode: {
      type: String,
      default: '',
    },

    testCases: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },

    evaluationCriteria: {
      type: String,
      default: '',
    },

    answerKey: {
      type: String,
      select: false,
    },
  },
  { timestamps: true }
)

// Main assessment schema
const assessmentSchema = new mongoose.Schema(
  {
    facultyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },

    description: {
      type: String,
      default: '',
    },

    skill: {
      type: String,
      required: true,
    },

    duration: {
      type: Number,
      required: true,
      min: 1,
    },

    totalMarks: {
      type: Number,
      required: true,
      min: 1,
    },

    questions: {
      type: [questionSchema],
      validate: {
        validator: (questions) => questions.length > 0,
        message: 'An assessment must contain at least one question.',
      },
    },

    shareCode: {
      type: String,
      unique: true,
      sparse: true,
      default: () => crypto.randomBytes(12).toString('hex'),
    },

    status: {
      type: String,
      enum: ['draft', 'published', 'closed'],
      default: 'draft',
    },

    securitySettings: {
      disableCopyPaste: {
        type: Boolean,
        default: true,
      },

      tabSwitchWarning: {
        type: Boolean,
        default: true,
      },

      autoSubmitAfterViolations: {
        type: Number,
        default: 0,
        min: 0,
      },
    },
  },
  { timestamps: true }
)

assessmentSchema.index({ facultyId: 1, createdAt: -1 })
assessmentSchema.index({ status: 1 })

const Assessment = mongoose.model('Assessment', assessmentSchema)

module.exports = Assessment
