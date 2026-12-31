
require('dotenv').config()

const app = require('./app')
const connectDB = require('./config/db')

const PORT = process.env.PORT || 5000

const startServer = async () => {
  try {
    // Connect to MongoDB before starting the server
    await connectDB()

    // Start Express server
    app.listen(PORT, () => {
      console.log(`SkillProof backend running on port ${PORT}`)
      console.log(`Health check: http://localhost:${PORT}/api/health`)
    })
  } catch (error) {
    console.error('Failed to start SkillProof backend:', error.message)
    process.exit(1)
  }
}

startServer()
