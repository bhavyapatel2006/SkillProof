
const express = require('express')
const { register, login } = require('../../controllers/authController')

const router = express.Router()

// Register a new Student or Faculty account
router.post('/register', register)

// Login an existing account
router.post('/login', login)

module.exports = router
