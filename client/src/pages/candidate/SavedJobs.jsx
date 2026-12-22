
import "./SavedJobs.css";

const savedJobs = [
  {
    id: 1,
    role: "Frontend Developer",
    company: "TechNova Solutions",
    location: "Gurugram",
    type: "Full Time",
    salary: "₹4 - 6 LPA",
    posted: "2 days ago",
  },
  {
    id: 2,
    role: "React Developer",
    company: "PixelCraft",
    location: "Remote",
    type: "Remote",
    salary: "₹5 - 8 LPA",
    posted: "3 days ago",
  },
  {
    id: 3,
    role: "UI/UX Designer",
    company: "CloudBridge",
    location: "Delhi",
    type: "Full Time",
    salary: "₹3 - 5 LPA",
    posted: "5 days ago",
  },
];

function SavedJobs() {
  return (
    <div className="saved-jobs">
      <div className="saved-jobs-heading">
        <p className="saved-jobs-eyebrow">CANDIDATE PORTAL</p>
        <h1>Saved Jobs</h1>
        <p>Keep track of the opportunities you are interested in.</p>
      </div>

      <div className="saved-jobs-count">
        <span>🔖</span>
        <div>
          <h2>{savedJobs.length} Saved Jobs</h2>
          <p>Your bookmarked job opportunities</p>
        </div>
      </div>

      <div className="saved-jobs-list">
        {savedJobs.map((job) => (
          <article className="saved-job-card" key={job.id}>
            <div className="saved-job-top">
              <div className="saved-company-avatar">
                {job.company.charAt(0)}
              </div>

              <div className="saved-job-info">
                <h2>{job.role}</h2>
                <p>{job.company}</p>
              </div>

              <span className="saved-bookmark">🔖</span>
            </div>

            <div className="saved-job-details">
              <span>📍 {job.location}</span>
              <span>💼 {job.type}</span>
              <span>💰 {job.salary}</span>
            </div>

            <div className="saved-job-footer">
              <span>Posted {job.posted}</span>
              <button type="button" className="apply-job-btn">
                Apply Now →
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default SavedJobs;
