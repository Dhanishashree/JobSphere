import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./SavedJobs.css";

function SavedJobs() {
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSavedJobs = async () => {
    try {
      const storedUser = localStorage.getItem("user");

      if (!storedUser) {
        navigate("/login");
        return;
      }

      const user = JSON.parse(storedUser);

      const response = await fetch(
        `http://127.0.0.1:5000/api/saved-jobs/${user.id}`
      );

      const data = await response.json();

      if (response.ok) {
        setJobs(data.jobs || []);
      } else {
        console.error(data.message);
      }
    } catch (error) {
      console.error("Failed to load saved jobs:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSavedJobs();
  }, []);

  const removeSavedJob = async (savedId) => {
    try {
      const response = await fetch(
        `http://127.0.0.1:5000/api/saved-jobs/${savedId}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (response.ok) {
        setJobs((currentJobs) =>
          currentJobs.filter(
            (job) => job.saved_id !== savedId
          )
        );
      } else {
        alert(data.error || "Unable to remove job");
      }
    } catch (error) {
      console.error(error);
      alert("Unable to remove job");
    }
  };

  if (loading) {
    return (
      <main className="saved-jobs-page">
        <div className="saved-jobs-container">
          <h1>Saved Jobs</h1>
          <p>Loading saved jobs...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="saved-jobs-page">
      <div className="saved-jobs-container">

        <div className="saved-jobs-header">

          <div>
            <p className="saved-label">
              YOUR COLLECTION
            </p>

            <h1>Saved Jobs ❤️</h1>

            <p>
              Jobs you've saved for later.
            </p>
          </div>

          <Link
            to="/jobs"
            className="browse-jobs-btn"
          >
            Browse Jobs →
          </Link>

        </div>

        {jobs.length === 0 ? (

          <div className="empty-saved-jobs">

            <div className="empty-icon">
              ♡
            </div>

            <h2>No saved jobs yet</h2>

            <p>
              Save interesting jobs and find them here later.
            </p>

            <Link
              to="/jobs"
              className="browse-jobs-btn"
            >
              Find Jobs
            </Link>

          </div>

        ) : (

          <div className="saved-jobs-list">

            {jobs.map((job) => (

              <div
                className="saved-job-card"
                key={job.saved_id}
              >

                <div className="saved-job-top">

                  <div className="saved-company-logo">
                    {job.company
                      ?.charAt(0)
                      ?.toUpperCase() || "J"}
                  </div>

                  <div className="saved-job-main">

                    <p className="saved-company">
                      {job.company}
                    </p>

                    <h2>{job.title}</h2>

                    <div className="saved-job-meta">

                      <span>
                        📍 {job.location}
                      </span>

                      <span>
                        ◷ {job.job_type}
                      </span>

                    </div>

                  </div>

                  <span className="saved-badge">
                    ♥ Saved
                  </span>

                </div>

                <div className="saved-job-bottom">

                  <span className="saved-salary">
                    {job.salary}
                  </span>

                  <div className="saved-actions">

                    <button
                      className="remove-saved-btn"
                      onClick={() =>
                        removeSavedJob(job.saved_id)
                      }
                    >
                      Remove
                    </button>

                    <a
                      href={job.application_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="saved-apply-btn"
                    >
                      Apply Now →
                    </a>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>
    </main>
  );
}

export default SavedJobs;