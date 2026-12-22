
import "./ApplicationDetails.css";

function ApplicationDetails() {
  const application = {
    role: "Frontend Developer",
    company: "TechNova Solutions",
    location: "Gurugram",
    appliedDate: "18 December 2026",
    status: "Under Review",
    jobType: "Full Time",
    salary: "₹4 - 6 LPA",
  };

  const steps = [
    { title: "Application Submitted", date: "18 Dec 2026", completed: true },
    { title: "Application Under Review", date: "In Progress", completed: true },
    { title: "Interview", date: "Pending", completed: false },
    { title: "Final Decision", date: "Pending", completed: false },
  ];

  return (
    <div className="application-details">
      <div className="details-heading">
        <p className="details-eyebrow">CANDIDATE PORTAL</p>
        <h1>Application Details</h1>
        <p>View the details and progress of your job application.</p>
      </div>

      <div className="details-card">
        <div className="details-company">
          <div className="details-avatar">
            {application.company.charAt(0)}
          </div>

          <div>
            <h2>{application.role}</h2>
            <p>{application.company}</p>
          </div>

          <span className="details-status">{application.status}</span>
        </div>

        <div className="details-info-grid">
          <div>
            <label>Location</label>
            <p>{application.location}</p>
          </div>
          <div>
            <label>Job Type</label>
            <p>{application.jobType}</p>
          </div>
          <div>
            <label>Salary</label>
            <p>{application.salary}</p>
          </div>
          <div>
            <label>Applied On</label>
            <p>{application.appliedDate}</p>
          </div>
        </div>
      </div>

      <div className="application-progress-card">
        <h2>Application Progress</h2>
        <p className="progress-description">
          Track each stage of your application process.
        </p>

        <div className="application-timeline">
          {steps.map((step, index) => (
            <div className="timeline-item" key={step.title}>
              <div
                className={`timeline-marker ${step.completed ? "completed" : ""}`}
              >
                {step.completed ? "✓" : index + 1}
              </div>

              <div className="timeline-content">
                <h3>{step.title}</h3>
                <p>{step.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ApplicationDetails;
