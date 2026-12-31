
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'

function RegisterPage() {
  const navigate = useNavigate()

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('student')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [agreeToTerms, setAgreeToTerms] = useState(false)
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (
      !fullName.trim() ||
      !email.trim() ||
      !password ||
      !confirmPassword
    ) {
      setError('Please complete all required fields.')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.')
      return
    }

    if (password.length < 8) {
      setError('Your password must contain at least 8 characters.')
      return
    }

    if (password !== confirmPassword) {
      setError('Your passwords do not match.')
      return
    }

    if (!agreeToTerms) {
      setError('Please agree to the Terms and Conditions.')
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch(
        'http://localhost:5000/api/v1/auth/register',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: fullName.trim(),
            email: email.trim().toLowerCase(),
            password,
            role,
          }),
        }
      )

      const data = await response.json().catch(() => ({}))

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || 'Registration failed. Please try again.'
        )
      }

      if (!data.token || !data.user) {
        throw new Error('Registration response was incomplete.')
      }

      // Clear any previous remembered login.
      localStorage.removeItem('skillproof-token')
      localStorage.removeItem('skillproof-user')

      // Store the new authenticated session.
      sessionStorage.setItem('skillproof-token', data.token)
      sessionStorage.setItem('skillproof-user', JSON.stringify(data.user))
      sessionStorage.setItem('skillproof-selected-role', data.user.role)
      sessionStorage.setItem('skillproof-user-name', data.user.name)
      sessionStorage.setItem('skillproof-user-email', data.user.email)

      // Redirect using the role returned by the backend.
      if (data.user.role === 'faculty') {
        navigate('/faculty/dashboard')
      } else {
        navigate('/student/dashboard')
      }
    } catch (error) {
      console.error('Registration error:', error)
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
          <h1>Create Your Account</h1>
          <p>Join SkillProof and start proving your skills.</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="register-name">Full Name</label>
            <input
              id="register-name"
              type="text"
              placeholder="Enter your full name"
              value={fullName}
              onChange={(event) => {
                setFullName(event.target.value)
                setError('')
              }}
              autoComplete="name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="register-email">Email Address</label>
            <input
              id="register-email"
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
            <label htmlFor="register-role">Choose Your Role</label>
            <select
              id="register-role"
              value={role}
              onChange={(event) => setRole(event.target.value)}
              required
            >
              <option value="student">Student</option>
              <option value="faculty">Faculty / Interviewer</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="register-password">Password</label>

            <div className="password-input-wrapper">
              <input
                id="register-password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Create a password (minimum 8 characters)"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value)
                  setError('')
                }}
                autoComplete="new-password"
                minLength={8}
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

          <div className="form-group">
            <label htmlFor="register-confirm-password">
              Confirm Password
            </label>

            <input
              id="register-confirm-password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password again"
              value={confirmPassword}
              onChange={(event) => {
                setConfirmPassword(event.target.value)
                setError('')
              }}
              autoComplete="new-password"
              required
            />
          </div>

          <label className="remember-me">
            <input
              type="checkbox"
              checked={agreeToTerms}
              onChange={(event) => {
                setAgreeToTerms(event.target.checked)
                setError('')
              }}
            />
            <span>I agree to the Terms and Conditions.</span>
          </label>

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
            {isSubmitting ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </AuthLayout>
  )
}

export default RegisterPage
