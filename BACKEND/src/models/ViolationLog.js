
const mongoose = require('mongoose')

const violationLogSchema = new mongoose.Schema(
  {
    assessmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Assessment',
      required: true,
      index: true,
    },

    attemptId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Attempt',
      required: true,
      index: true,
    },

    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },

    eventType: {
      type: String,
      required: true,
      enum: [
        'tab-switch',
        'copy',
        'cut',
        'paste',
        'context-menu',
        'fullscreen-exit',
        'other',
      ],
    },

    details: {
      type: String,
      default: '',
    },

    metadata: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },

    occurredAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
)

violationLogSchema.index({ assessmentId: 1, occurredAt: -1 })
violationLogSchema.index({ attemptId: 1, occurredAt: 1 })

const ViolationLog = mongoose.model('ViolationLog', violationLogSchema)

module.exports = ViolationLog
