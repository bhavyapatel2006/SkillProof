
const express = require('express')

const {
  createAssessment,
  getMyAssessments,
  getAssessmentById,
} = require('../../controllers/assessmentController')

const {
  protect,
  authorize,
} = require('../../middleware/authMiddleware')

const router = express.Router()

// Protect all assessment routes
router.use(protect, authorize('faculty'))

// Create assessment
router.post('/', createAssessment)

// Get assessments created by logged-in faculty
router.get('/my', getMyAssessments)

// Get a particular assessment
router.get('/:id', getAssessmentById)

module.exports = router
