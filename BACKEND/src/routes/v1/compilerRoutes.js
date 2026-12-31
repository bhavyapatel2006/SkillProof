
const express = require('express')
const { runCode } = require('../../controllers/compilerController')
const { protect } = require('../../middleware/authMiddleware')

const router = express.Router()

// Both authenticated students and faculty can use the compiler.
router.use(protect)

router.post('/run', runCode)

module.exports = router
