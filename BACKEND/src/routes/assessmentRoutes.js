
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
  protect,
  authorize,
} = require('../../middleware/authMiddleware')

const router = express.Router()

// All assessment routes require faculty authentication
router.use(protect, authorize('faculty'))

// Create and retrieve assessments
router.post('/', createAssessment)
router.get('/my', getMyAssessments)

// Retrieve candidate attempts and evaluate a candidate
router.get('/:id/attempts', getAssessmentAttempts)
router.put(
  '/:assessmentId/attempts/:attemptId/evaluate',
  evaluateAttempt
)

// Retrieve an individual assessment
router.get('/:id', getAssessmentById)

module.exports = router
