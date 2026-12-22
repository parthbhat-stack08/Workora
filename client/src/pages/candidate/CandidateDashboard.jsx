
import "./CandidateDashboard.css";

const stats = [
  { label: "Applied Jobs", value: "12", icon: "📨", color: "blue" },
  { label: "Shortlisted", value: "04", icon: "⭐", color: "green" },
  { label: "Interviews", value: "02", icon: "📅", color: "purple" },
  { label: "Saved Jobs", value: "08", icon: "🔖", color: "orange" },
];

const applications = [
  {
    role: "Frontend Developer",
    company: "TechNova Solutions",
    date: "18 Dec 2026",
    status: "Under Review",
  },
  {
    role: "React Developer",
    company: "PixelCraft",
    date: "16 Dec 2026",
    status: "Shortlisted",
  },
  {
    role: "UI Developer",
    company: "CloudBridge",
    date: "14 Dec 2026",
    status: "Interview",
  },
];

function CandidateDashboard() {
  return (
    <div className="candidate-dashboard">
      <header className="dashboard-header">
        <div>
          <p className="dashboard-eyebrow">CANDIDATE PORTAL</p>
          <h1>Welcome back, Candidate! 👋</h1>
          <p className="dashboard-subtitle">
            Track your applications and take the next step in your career.
          </p>
        </div>
        <div className="dashboard-avatar">C</div>
      </header>

      <section className="profile-progress">
        <div>
          <p className="section-label">YOUR PROFILE</p>
          <h2>Complete your profile</h2>
          <p>A complete profile can help recruiters know you better.</p>
          <button className="dashboard-primary-btn">Complete Profile →</button>
        </div>
        <div className="progress-circle">
          <strong>70%</strong>
          <span>Completed</span>
        </div>
      </section>

      <section className="stats-grid">
        {stats.map((stat) => (
          <article className="stat-card" key={stat.label}>
            <div className={`stat-icon ${stat.color}`}>{stat.icon}</div>
            <div>
              <p>{stat.label}</p>
              <h2>{stat.value}</h2>
            </div>
          </article>
        ))}
      </section>

      <section className="applications-section">
        <div className="section-heading">
          <div>
            <p className="section-label">YOUR ACTIVITY</p>
            <h2>Recent Applications</h2>
          </div>
          <button className="dashboard-text-btn">View All →</button>
        </div>

        <div className="applications-list">
          {applications.map((application) => (
            <article className="application-card" key={application.company}>
              <div className="company-avatar">
                {application.company.charAt(0)}
              </div>
              <div className="application-info">
                <h3>{application.role}</h3>
                <p>{application.company}</p>
              </div>
              <p className="application-date">{application.date}</p>
              <span
                className={`application-status ${application.status
                  .toLowerCase()
                  .replace(" ", "-")}`}
              >
                {application.status}
              </span>
            </article>
          ))}
        </div>
      </section>

      <section className="dashboard-tip">
        <span>💡</span>
        <div>
          <h3>Career tip</h3>
          <p>
            Keep your resume updated and apply regularly to find the right
            opportunity.
          </p>
        </div>
      </section>
    </div>
  );
}

export default CandidateDashboard;
