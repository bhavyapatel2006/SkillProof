
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'

function LoginPage() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (!email.trim() || !password) {
      setError('Please enter your email and password.')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.')
      return
    }

    if (password.length < 8) {
      setError('Password must contain at least 8 characters.')
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch(
        'http://localhost:5000/api/v1/auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: email.trim().toLowerCase(),
            password,
          }),
        }
      )

      const data = await response.json().catch(() => ({}))

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Login failed. Please try again.')
      }

      if (!data.token || !data.user || !['student', 'faculty'].includes(data.user.role)) {
        throw new Error('Login response was incomplete or invalid.')
      }

      // Remove any previous session before storing the new one.
      localStorage.removeItem('skillproof-token')
      localStorage.removeItem('skillproof-user')
      sessionStorage.removeItem('skillproof-token')
      sessionStorage.removeItem('skillproof-user')

      // Remember Me controls whether the login survives closing the browser.
      const storage = rememberMe ? localStorage : sessionStorage

      storage.setItem('skillproof-token', data.token)
      storage.setItem('skillproof-user', JSON.stringify(data.user))

      // Keep the existing dashboard welcome details available.
      sessionStorage.setItem('skillproof-selected-role', data.user.role)
      sessionStorage.setItem('skillproof-user-name', data.user.name)
      sessionStorage.setItem('skillproof-user-email', data.user.email)

      // Redirect according to the authenticated backend role.
      if (data.user.role === 'faculty') {
        navigate('/faculty/dashboard')
      } else {
        navigate('/student/dashboard')
      }
    } catch (error) {
      console.error('Login error:', error)
      setError(
        error.message ||
        'Unable to connect to the server. Please check whether the backend is running.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthLayout>
      <div className="auth-form-container">
        <div className="auth-form-header">
          <h1>Welcome Back!</h1>
          <p>Login to continue your SkillProof journey.</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="login-email">Email Address</label>

            <input
              id="login-email"
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value)
                setError('')
              }}
              autoComplete="email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="login-password">Password</label>

            <div className="password-input-wrapper">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value)
                  setError('')
                }}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((previous) => !previous)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <div className="auth-form-options">
            <label className="remember-me">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(event) => setRememberMe(event.target.checked)}
              />
              <span>Remember Me</span>
            </label>

            <span className="forgot-password">
              Forgot Password?
            </span>
          </div>

          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="auth-submit-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Logging In...' : 'Login'}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Don't have an account?{' '}
            <Link to="/register">Create an Account</Link>
          </p>
        </div>
      </div>
    </AuthLayout>
  )
}

export default LoginPage
