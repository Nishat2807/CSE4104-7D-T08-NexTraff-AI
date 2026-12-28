import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Profile.css'

function Profile() {
  const navigate = useNavigate()

  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem('token')

      if (!token) {
        navigate('/login')
        return
      }

      try {
        const response = await fetch('http://localhost:5000/api/profile', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })

        const data = await response.json()

        console.log('PROFILE DATA:', data)

        if (!response.ok) {
          throw new Error(data.message || 'Unable to load profile.')
        }

        setUser(data.user || data)

      } catch (error) {
        setMessage(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  if (loading) {
    return <div className="profile-loading">Loading Profile...</div>
  }

  return (
    <div className="profile-page">
      <div className="profile-card">

        <div className="profile-logo">
          🚦 NexTraff <span>AI</span>
        </div>

        <div className="profile-avatar">👤</div>

        <h1>My Profile</h1>
        <p className="profile-subtitle">Your account information</p>

        {message && (
          <p className="profile-error">{message}</p>
        )}

        {user && (
          <div className="profile-information">

            <div className="profile-item">
              <label>Full Name</label>
              <p>
                {user.full_name || user.fullName || 'Not available'}
              </p>
            </div>

            <div className="profile-item">
              <label>Email Address</label>
              <p>{user.email || 'Not available'}</p>
            </div>

            <div className="profile-item">
              <label>Account ID</label>
              <p>{user.id || 'Not available'}</p>
            </div>

            <div className="profile-item">
              <label>Account Role</label>
              <p>{user.role || 'User'}</p>
            </div>

          </div>
        )}

        <Link to="/dashboard" className="profile-dashboard-button">
          Back to Dashboard
        </Link>

        <button
          onClick={handleLogout}
          className="profile-logout-button"
        >
          Logout
        </button>

      </div>
    </div>
  )
}

export default Profile