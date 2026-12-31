
const express = require('express')

const {
  createAssessment,
  getMyAssessments,
  getAssessmentById,
  getAssessmentAttempts,
} = require('../../controllers/assessmentController')

const {
  evaluateAttempt,
} = require('../../controllers/evaluationController')

const {
  getAttemptViolations,
} = require('../../controllers/violationController')

const {
  protect,
  authorize,
} = require('../../middleware/authMiddleware')

const router = express.Router()

// All assessment routes require faculty authentication
router.use(protect, authorize('faculty'))

// Create a new assessment
router.post('/', createAssessment)

// Get all assessments created by the logged-in faculty
router.get('/my', getMyAssessments)

// Get all student attempts for a particular assessment
router.get('/:id/attempts', getAssessmentAttempts)

// Evaluate an individual student's attempt
router.put(
  '/:assessmentId/attempts/:attemptId/evaluate',
  evaluateAttempt
)

// Retrieve security violations for a candidate attempt
router.get(
  '/:assessmentId/attempts/:attemptId/violations',
  getAttemptViolations
)

// Get a particular assessment
router.get('/:id', getAssessmentById)

module.exports = router
