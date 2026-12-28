import './App.css'
import { Routes, Route, Link } from 'react-router-dom'

import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'
import Upload from './pages/Upload'

function HomePage() {
  return (
    <div className="home-page">
      <nav className="navbar">
        <div className="logo">🚦 NexTraff <span>AI</span></div>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <Link to="/login">Login</Link>
          <Link to="/register" className="nav-button">Get Started</Link>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="hero-tag">AI-POWERED TRAFFIC MONITORING</p>
          <h1>Smarter Traffic<br /><span>Management</span><br />Starts Here.</h1>
          <p>NexTraff AI analyzes traffic videos using artificial intelligence to detect vehicles and understand road congestion.</p>
          <div className="hero-buttons">
            <Link to="/register"><button>Get Started →</button></Link>
            <Link to="/login"><button className="secondary-button">Explore Dashboard</button></Link>
          </div>
        </div>

        <div className="hero-visual">
          <div className="traffic-card">
            <h3>Traffic Analysis</h3>
            <div className="traffic-number">1,248</div>
            <p>Vehicles Detected</p>
            <div className="traffic-status">● Congestion: Medium</div>
            <div className="traffic-bars">
              <div></div><div></div><div></div><div></div><div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="features" id="features">
        <h2>Our Key Features</h2>
        <p>Smart technology for better traffic understanding.</p>
        <div className="feature-container">
          <div className="feature-card">
            <div>🚗</div><h3>Vehicle Detection</h3>
            <p>Detect and classify vehicles from uploaded traffic videos.</p>
          </div>
          <div className="feature-card">
            <div>📊</div><h3>Traffic Analysis</h3>
            <p>Analyze vehicle counts and understand congestion levels.</p>
          </div>
          <div className="feature-card">
            <div>🤖</div><h3>AI Technology</h3>
            <p>Use computer vision technology for intelligent monitoring.</p>
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <h2>About NexTraff AI</h2>
        <p>NexTraff AI is a web-based traffic monitoring and congestion analysis system designed to support smarter transportation management through artificial intelligence.</p>
      </section>

      <footer>
        <p>© 2026 NexTraff AI | Software Development III Project</p>
        <p>CSE4104-7D-T08</p>
      </footer>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/upload" element={<Upload />} />
    </Routes>
  )
}

export default App