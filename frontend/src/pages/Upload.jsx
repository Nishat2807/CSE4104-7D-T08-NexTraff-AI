import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Upload.css'

function Upload() {
  const [file, setFile] = useState(null)
  const [message, setMessage] = useState('')

  const handleUpload = (e) => {
    e.preventDefault()

    if (!file) {
      setMessage('Please select a traffic video first.')
      return
    }

    setMessage('Video selected successfully! AI analysis feature is under development.')
  }

  return (
    <div className="upload-page">
      <div className="upload-card">
        <div className="upload-logo">🚦 NexTraff <span>AI</span></div>

        <h1>Traffic Video Analysis</h1>
        <p>Upload a traffic video for congestion analysis.</p>

        <form onSubmit={handleUpload}>
          <div className="upload-box">
            <div className="upload-icon">📹</div>
            <h3>Select Traffic Video</h3>
            <p>Choose an MP4, AVI or MOV video</p>

            <input
              type="file"
              accept="video/*"
              onChange={(e) => {
                setFile(e.target.files[0])
                setMessage('')
              }}
            />

            {file && <p className="selected-file">Selected: {file.name}</p>}
          </div>

          <button type="submit" className="analyze-button">
            Start AI Analysis
          </button>
        </form>

        {message && <p className="upload-message">{message}</p>}

        <Link to="/dashboard" className="back-button">
          ← Back to Dashboard
        </Link>
      </div>
    </div>
  )
}

export default Upload