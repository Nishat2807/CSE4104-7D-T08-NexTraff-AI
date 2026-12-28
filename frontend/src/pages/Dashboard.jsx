import { Link } from 'react-router-dom'
import './Dashboard.css'

function Dashboard() {
  const stats = [
    { title: 'Total Vehicles', number: '1,248', icon: '🚗' },
    { title: 'Cars', number: '856', icon: '🚙' },
    { title: 'Buses', number: '124', icon: '🚌' },
    { title: 'Trucks', number: '168', icon: '🚚' },
    { title: 'Motorcycles', number: '100', icon: '🏍️' },
  ]

  const history = [
    { name: 'Traffic Video 01', date: '28 Dec 2026', vehicles: 450, status: 'High' },
    { name: 'Traffic Video 02', date: '27 Dec 2026', vehicles: 320, status: 'Medium' },
    { name: 'Traffic Video 03', date: '26 Dec 2026', vehicles: 210, status: 'Low' },
  ]

  return (
    <div className="dashboard-page">

      <aside className="dashboard-sidebar">
        <h2>🚦 NexTraff <span>AI</span></h2>

        <nav>
          <a href="#dashboard" className="active">📊 Dashboard</a>
          <a href="#history">📁 Analysis History</a>
          <a href="#upload">📤 Upload Video</a>
          <a href="#profile">👤 My Profile</a>
        </nav>

        <Link to="/" className="logout-link">← Back to Home</Link>
      </aside>

      <main className="dashboard-main">

        <header className="dashboard-header">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome to your NexTraff AI dashboard.</p>
          </div>

          <div className="dashboard-user">
            👤 User
          </div>
        </header>

        <section className="dashboard-welcome">
          <div>
            <h2>Traffic Monitoring Overview</h2>
            <p>Monitor vehicle detection and traffic congestion analysis.</p>
          </div>

          <a href="#upload" className="upload-button">
            + Upload Traffic Video
          </a>
        </section>

        <section className="dashboard-stats">
          {stats.map((item, index) => (
            <div className="stat-card" key={index}>
              <div className="stat-icon">{item.icon}</div>
              <p>{item.title}</p>
              <h2>{item.number}</h2>
            </div>
          ))}
        </section>

        <section className="congestion-section">
          <h2>Current Congestion Level</h2>

          <div className="congestion-card">
            <div>
              <h3>Medium Congestion</h3>
              <p>Sample dashboard information</p>
            </div>

            <span className="medium-badge">MEDIUM</span>
          </div>
        </section>

        <section className="history-section" id="history">
          <h2>Recent Analysis History</h2>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Video Name</th>
                  <th>Date</th>
                  <th>Vehicles</th>
                  <th>Congestion</th>
                </tr>
              </thead>

              <tbody>
                {history.map((item, index) => (
                  <tr key={index}>
                    <td>{item.name}</td>
                    <td>{item.date}</td>
                    <td>{item.vehicles}</td>
                    <td>
                      <span className={`status-badge ${item.status.toLowerCase()}`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <footer className="dashboard-footer">
          © 2026 NexTraff AI | CSE4104-7D-T08
        </footer>

      </main>
    </div>
  )
}

export default Dashboard