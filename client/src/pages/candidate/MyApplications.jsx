
import "./MyApplications.css";

const applications = [
  {
    id: 1,
    role: "Frontend Developer",
    company: "TechNova Solutions",
    location: "Gurugram",
    date: "18 Dec 2026",
    status: "Under Review",
  },
  {
    id: 2,
    role: "React Developer",
    company: "PixelCraft",
    location: "Remote",
    date: "16 Dec 2026",
    status: "Shortlisted",
  },
  {
    id: 3,
    role: "UI Developer",
    company: "CloudBridge",
    location: "Delhi",
    date: "14 Dec 2026",
    status: "Interview",
  },
  {
    id: 4,
    role: "Web Developer",
    company: "CodeWorks",
    location: "Noida",
    date: "12 Dec 2026",
    status: "Rejected",
  },
];

function MyApplications() {
  return (
    <div className="my-applications">
      <div className="applications-heading">
        <p className="applications-eyebrow">CANDIDATE PORTAL</p>
        <h1>My Applications</h1>
        <p>Track and manage all your job applications in one place.</p>
      </div>

      <div className="application-summary">
        <div className="summary-card">
          <span>Total Applications</span>
          <h2>04</h2>
        </div>
        <div className="summary-card">
          <span>Under Review</span>
          <h2>01</h2>
        </div>
        <div className="summary-card">
          <span>Shortlisted</span>
          <h2>01</h2>
        </div>
        <div className="summary-card">
          <span>Interviews</span>
          <h2>01</h2>
        </div>
      </div>

      <section className="applications-table-section">
        <div className="applications-title">
          <h2>Application History</h2>
          <span>Recent applications</span>
        </div>

        <div className="applications-table-wrapper">
          <table className="applications-table">
            <thead>
              <tr>
                <th>Job Role</th>
                <th>Company</th>
                <th>Location</th>
                <th>Applied On</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {applications.map((application) => (
                <tr key={application.id}>
                  <td className="job-role">{application.role}</td>
                  <td>{application.company}</td>
                  <td>{application.location}</td>
                  <td>{application.date}</td>
                  <td>
                    <span
                      className={`application-badge ${application.status
                        .toLowerCase()
                        .replace(" ", "-")}`}
                    >
                      {application.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default MyApplications;
