
const mongoose = require('mongoose')

// Individual answers submitted by a student
const answerSchema = new mongoose.Schema(
  {
    questionId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },

    answerText: {
      type: String,
      default: '',
    },

    code: {
      type: String,
      default: '',
    },

    language: {
      type: String,
      default: '',
    },

    executionOutput: {
      type: String,
      default: '',
    },

    marksAwarded: {
      type: Number,
      default: 0,
      min: 0,
    },

    feedback: {
      type: String,
      default: '',
    },

    evaluated: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
)

// Main student assessment attempt schema
const attemptSchema = new mongoose.Schema(
  {
    assessmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Assessment',
      required: true,
      index: true,
    },

    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },

    attemptNumber: {
      type: Number,
      default: 1,
      min: 1,
    },

    answers: {
      type: [answerSchema],
      default: [],
    },

    status: {
      type: String,
      enum: [
        'in-progress',
        'submitted',
        'auto-submitted',
        'evaluated',
      ],
      default: 'in-progress',
    },

    startedAt: {
      type: Date,
      default: Date.now,
    },

    submittedAt: {
      type: Date,
      default: null,
    },

    expiresAt: {
      type: Date,
      default: null,
    },

    totalScore: {
      type: Number,
      default: 0,
      min: 0,
    },

    totalMarks: {
      type: Number,
      default: 0,
      min: 0,
    },

    percentage: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    facultyFeedback: {
      type: String,
      default: '',
    },

    evaluatedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
)

// Retrieve attempts efficiently for a particular assessment and student
attemptSchema.index({
  assessmentId: 1,
  studentId: 1,
  attemptNumber: 1,
}, { unique: true })

attemptSchema.index({ assessmentId: 1, status: 1 })
attemptSchema.index({ studentId: 1, createdAt: -1 })

const Attempt = mongoose.model('Attempt', attemptSchema)

module.exports = Attempt
