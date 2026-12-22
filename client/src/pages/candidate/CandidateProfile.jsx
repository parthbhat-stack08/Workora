
import "./CandidateProfile.css";

function CandidateProfile() {
  return (
    <div className="candidate-profile">
      <div className="profile-heading">
        <p className="profile-eyebrow">CANDIDATE PORTAL</p>
        <h1>My Profile</h1>
        <p>Manage your personal information and professional details.</p>
      </div>

      <div className="profile-card">
        <div className="profile-top">
          <div className="profile-avatar">C</div>
          <div>
            <h2>Candidate Name</h2>
            <p>Frontend Developer</p>
            <span className="profile-badge">Profile Active</span>
          </div>
        </div>

        <div className="profile-section">
          <h3>Personal Information</h3>
          <div className="profile-details">
            <div>
              <label>Full Name</label>
              <p>Candidate Name</p>
            </div>
            <div>
              <label>Email Address</label>
              <p>candidate@email.com</p>
            </div>
            <div>
              <label>Phone Number</label>
              <p>+91 98765 43210</p>
            </div>
            <div>
              <label>Location</label>
              <p>India</p>
            </div>
          </div>
        </div>

        <div className="profile-section">
          <h3>Professional Information</h3>
          <div className="profile-details">
            <div>
              <label>Job Role</label>
              <p>Frontend Developer</p>
            </div>
            <div>
              <label>Experience</label>
              <p>Fresher</p>
            </div>
            <div>
              <label>Skills</label>
              <p>HTML, CSS, JavaScript, React</p>
            </div>
            <div>
              <label>Education</label>
              <p>Bachelor's Degree</p>
            </div>
          </div>
        </div>

        <div className="profile-section">
          <h3>About Me</h3>
          <p className="profile-about">
            I am a motivated candidate interested in frontend development
            and building user-friendly web applications.
          </p>
        </div>
      </div>
    </div>
  );
}

export default CandidateProfile;
