import { useState } from 'react'
import './Login.css'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    setMessage('')

    if (!email || !password) {
      setMessage('Please enter your email and password.')
      return
    }

    try {
      setLoading(true)

      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Login failed. Please try again.')
      }

      if (data.token) {
        localStorage.setItem('token', data.token)
        setMessage('Login successful! You are now authenticated.')
      } else {
        setMessage('Login response did not contain an authentication token.')
      }

    } catch (error) {
      setMessage(error.message || 'Unable to connect to the server.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">🚦 NexTraff <span>AI</span></div>

        <h1>Welcome Back!</h1>
        <p className="login-subtitle">
          Login to your NexTraff AI account
        </p>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        {message && <div className="login-message">{message}</div>}

        <p className="login-footer">
          AI-Powered Traffic Monitoring System
        </p>
      </div>
    </div>
  )
}

export default Login