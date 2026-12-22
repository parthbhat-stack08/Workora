
import { useState } from "react";
import "./ResumeUpload.css";

function ResumeUpload() {
  const [resume, setResume] = useState(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];

    if (file) {
      const allowedTypes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ];

      if (!allowedTypes.includes(file.type)) {
        alert("Please upload a PDF or Word document.");
        event.target.value = "";
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        alert("File size must be less than 5 MB.");
        event.target.value = "";
        return;
      }

      setResume(file);
    }
  };

  const handleRemove = () => {
    setResume(null);
    document.getElementById("resume-file").value = "";
  };

  return (
    <div className="resume-upload">
      <div className="resume-heading">
        <p className="resume-eyebrow">CANDIDATE PORTAL</p>
        <h1>Resume Upload</h1>
        <p>Upload your latest resume to showcase your skills and experience.</p>
      </div>

      <div className="resume-card">
        <div className="resume-icon">📄</div>

        <h2>Upload Your Resume</h2>
        <p className="resume-description">
          Choose a PDF or Word document from your device.
        </p>

        <label htmlFor="resume-file" className="resume-upload-area">
          <span className="upload-cloud">☁️</span>
          <strong>Click to browse files</strong>
          <span>PDF, DOC or DOCX (Maximum 5 MB)</span>
        </label>

        <input
          id="resume-file"
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={handleFileChange}
          hidden
        />

        {resume && (
          <div className="selected-resume">
            <span>📎</span>
            <div>
              <strong>{resume.name}</strong>
              <p>{(resume.size / 1024 / 1024).toFixed(2)} MB</p>
            </div>
            <button type="button" onClick={handleRemove}>
              Remove
            </button>
          </div>
        )}

        <button
          type="button"
          className="resume-submit-btn"
          disabled={!resume}
          onClick={() => alert("Resume selected! Backend upload integration is pending.")}
        >
          Upload Resume
        </button>

        <p className="resume-note">
          Your resume will help recruiters understand your qualifications.
        </p>
      </div>
    </div>
  );
}

export default ResumeUpload;
