
const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const { rateLimit } = require('express-rate-limit')

// Import API routes
const authRoutes = require('./routes/v1/authRoutes')
const assessmentRoutes = require('./routes/v1/assessmentRoutes')
const attemptRoutes = require('./routes/v1/attemptRoutes')
const compilerRoutes = require('./routes/v1/compilerRoutes')

const app = express()

// Security headers
app.use(helmet())

// Allow frontend to communicate with backend
app.use(
  cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    credentials: true,
  })
)

// Parse incoming request data
app.use(express.json({ limit: '1mb' }))
app.use(express.urlencoded({ extended: true }))

// API rate limiting
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 200,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
})

app.use('/api', apiLimiter)

// Authentication routes
app.use('/api/v1/auth', authRoutes)

// Faculty assessment routes
app.use('/api/v1/assessments', assessmentRoutes)

// Student assessment attempt routes
app.use('/api/v1/attempts', attemptRoutes)

// Online compiler routes
app.use('/api/v1/compiler', compilerRoutes)

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'SkillProof API is running successfully.',
    timestamp: new Date().toISOString(),
  })
})

// Root endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to SkillProof Backend API.',
  })
})

// Handle unknown endpoints
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found.',
  })
})

// Global error handler
app.use((err, req, res, next) => {
  console.error('Global error:', err)

  res.status(err.status || 500).json({
    success: false,
    message: 'An unexpected server error occurred.',
  })
})

module.exports = app
