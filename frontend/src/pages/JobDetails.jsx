import { useState } from "react";
import "./JobDetails.css";
import { useLocation, Link, useNavigate} from "react-router-dom";

function JobDetails() {
  const { state } = useLocation();
 const navigate = useNavigate();
  const job = state?.job;

  const [saved, setSaved] = useState(false);

  const company = job?.company?.display_name || "Company";
  const location =
    job?.location?.display_name || "Location not specified";

  const getSalary = () => {
    if (job?.salary_min && job?.salary_max) {
      return `₹${Number(job.salary_min).toLocaleString()} – ₹${Number(
        job.salary_max
      ).toLocaleString()}`;
    }

    if (job?.salary_min) {
      return `From ₹${Number(job.salary_min).toLocaleString()}`;
    }

    if (job?.salary_max) {
      return `Up to ₹${Number(job.salary_max).toLocaleString()}`;
    }

    return "Salary not specified";
  };

  const getJobType = () => {
    if (job?.contract_time === "full_time") return "Full Time";
    if (job?.contract_time === "part_time") return "Part Time";
    if (job?.contract_time === "contract") return "Contract";

    return "Job";
  };

  const handleSaveJob = async () => {
    try {
      // Get currently logged-in user
      const storedUser = localStorage.getItem("user");

      if (!storedUser) {
        alert("Please login to save a job");
        navigate("/login");
        return;
      }

      const user = JSON.parse(storedUser);

      const response = await fetch(
        "http://127.0.0.1:5000/api/saved-jobs",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            user_id: user.id,
            job_id: String(job.id),
            title: job.title,
            company: company,
            location: location,
            job_type: job.contract_time || "Job",
            salary: getSalary(),
            description: job.description || "",
            application_url: job.redirect_url || "",
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setSaved(true);
        alert(data.message);
      } else {
        alert(data.error || data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Unable to save job");
    }
  };

  if (!job) {
    return (
      <main style={{ padding: "60px", textAlign: "center" }}>
        <h2>Job not found</h2>

        <Link to="/jobs">
          ← Back to Jobs
        </Link>
      </main>
    );
  }

  return (
    <main className="job-details-page">

      <div className="job-details-container">

        <Link to="/jobs" className="back-link">
          ← Back to Jobs
        </Link>

        <div className="job-details-card">

          <div className="job-details-header">

            <div className="company-logo large">
              {company.charAt(0).toUpperCase()}
            </div>

            <div>
              <p className="job-company">
                {company}
              </p>

              <h1>{job.title}</h1>

              <div className="job-details-meta">
                <span>📍 {location}</span>
                <span>◷ {getJobType()}</span>
                <span>
                  ◉ {job.contract_type || "Permanent"}
                </span>
              </div>
            </div>

          </div>

          <div className="job-details-actions">

            <button
              className={`save-details-btn ${
                saved ? "saved" : ""
              }`}
              onClick={handleSaveJob}
            >
              {saved ? "♥ Saved" : "♡ Save Job"}
            </button>

            <a
              href={job.redirect_url}
              target="_blank"
              rel="noopener noreferrer"
              className="apply-btn"
            >
              Apply Now →
            </a>

          </div>

          <div className="job-details-salary">
            {getSalary()}
          </div>

          <section className="job-details-section">

            <h2>Job Description</h2>

            <div
              className="job-description"
              dangerouslySetInnerHTML={{
                __html:
                  job.description ||
                  "No job description available.",
              }}
            />

          </section>

          <section className="job-details-section">

            <h2>Job Information</h2>

            <div className="job-info-grid">

              <div>
                <strong>Company</strong>
                <p>{company}</p>
              </div>

              <div>
                <strong>Location</strong>
                <p>{location}</p>
              </div>

              <div>
                <strong>Job Type</strong>
                <p>{getJobType()}</p>
              </div>

              <div>
                <strong>Salary</strong>
                <p>{getSalary()}</p>
              </div>

            </div>

          </section>

        </div>

      </div>

    </main>
  );
}

export default JobDetails;