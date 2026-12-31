
const express = require('express')

const {
  startAttempt,
  submitAttempt,
  getMyAttempts,
} = require('../../controllers/attemptController')

const {
  logViolation,
} = require('../../controllers/violationController')

const {
  protect,
  authorize,
} = require('../../middleware/authMiddleware')

const router = express.Router()

router.use(protect, authorize('student'))

router.post('/start/:shareCode', startAttempt)
router.post('/:attemptId/submit', submitAttempt)
router.post('/:attemptId/violations', logViolation)
router.get('/my', getMyAttempts)

module.exports = router
