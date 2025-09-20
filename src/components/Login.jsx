import { Link } from 'react-router-dom'
import { useState } from 'react'
import UserTypeToggle from './UserTypeToggle'
import '../css/Auth.css'

function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  })
  const [userType, setUserType] = useState('client')

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Logging in:', { ...formData, userType })
    // Handle login submission
  }

  const handleUserTypeChange = (type) => {
    setUserType(type)
  }
  
  return (
    <main>
      <section className="auth-card compact">
        <div className="auth-header">
          <h1 className="auth-title compact">Login to your Account</h1>
          <p className="auth-subtitle">
            Don't have an account? <Link to="/sign-up" className="auth-link">Sign Up</Link>
          </p>
          <UserTypeToggle onUserTypeChange={handleUserTypeChange} />
        </div>

        <div className="form-container">
          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="input-group">
              <label htmlFor="email" className="form-label">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                className="form-input"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="input-group">
              <label htmlFor="password" className="form-label">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                className="form-input"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="checkbox-container">
              <input
                id="rememberMe"
                name="rememberMe"
                type="checkbox"
                checked={formData.rememberMe}
                onChange={handleInputChange}
              />
              <label htmlFor="rememberMe">
                Remember me
              </label>
            </div>

            <button type="submit" className="submit-btn">
              Login
            </button>

            <div style={{ textAlign: 'center', marginTop: '15px' }}>
              <Link to="/forgot-password" className="auth-link" style={{ fontSize: '0.85rem' }}>
                Forgot your password?
              </Link>
            </div>
          </form>
        </div>
      </section>
    </main>
  )
}

export default Login