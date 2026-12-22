
import "./EditProfile.css";

function EditProfile() {
  return (
    <div className="edit-profile">
      <div className="edit-heading">
        <p className="edit-eyebrow">CANDIDATE PORTAL</p>
        <h1>Edit Profile</h1>
        <p>Update your personal and professional information.</p>
      </div>

      <form className="edit-profile-form">
        <section className="edit-form-section">
          <h2>Personal Information</h2>

          <div className="edit-form-grid">
            <label>
              Full Name
              <input type="text" placeholder="Enter your full name" />
            </label>

            <label>
              Email Address
              <input type="email" placeholder="Enter your email" />
            </label>

            <label>
              Phone Number
              <input type="tel" placeholder="Enter phone number" />
            </label>

            <label>
              Location
              <input type="text" placeholder="Enter your location" />
            </label>
          </div>
        </section>

        <section className="edit-form-section">
          <h2>Professional Information</h2>

          <div className="edit-form-grid">
            <label>
              Job Title
              <input type="text" placeholder="e.g. Frontend Developer" />
            </label>

            <label>
              Experience
              <select defaultValue="">
                <option value="" disabled>Select experience</option>
                <option>Fresher</option>
                <option>0-1 Years</option>
                <option>1-3 Years</option>
                <option>3-5 Years</option>
                <option>5+ Years</option>
              </select>
            </label>

            <label className="full-width">
              Skills
              <textarea placeholder="Enter your skills" rows="3" />
            </label>

            <label className="full-width">
              About Me
              <textarea placeholder="Write something about yourself" rows="4" />
            </label>
          </div>
        </section>

        <div className="edit-form-actions">
          <button type="reset" className="cancel-btn">
            Reset
          </button>
          <button type="submit" className="save-btn">
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditProfile;
