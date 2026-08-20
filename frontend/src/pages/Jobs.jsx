import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import "./Jobs.css";

function Jobs() {
  const [searchParams] = useSearchParams();

  const [jobs, setJobs] = useState([]);

  const [keyword, setKeyword] = useState(
    searchParams.get("keyword") || ""
  );

  const [location, setLocation] = useState(
    searchParams.get("location") || ""
  );

  const [companyFilter, setCompanyFilter] = useState(
    searchParams.get("company") || ""
  );

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ================= SALARY =================

  const getSalary = (job) => {
    if (job.salary_min && job.salary_max) {
      return `₹${Number(
        job.salary_min
      ).toLocaleString()} – ₹${Number(
        job.salary_max
      ).toLocaleString()}`;
    }

    if (job.salary_min) {
      return `From ₹${Number(
        job.salary_min
      ).toLocaleString()}`;
    }

    if (job.salary_max) {
      return `Up to ₹${Number(
        job.salary_max
      ).toLocaleString()}`;
    }

    return "Salary not specified";
  };

  // ================= JOB TYPE =================

  const getJobType = (job) => {
    if (job.contract_time === "full_time") {
      return "Full Time";
    }

    if (job.contract_time === "part_time") {
      return "Part Time";
    }

    if (job.contract_time === "contract") {
      return "Contract";
    }

    return "Job";
  };

  // ================= FETCH JOBS =================

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError("");

      const params = new URLSearchParams();

      /*
        If coming from Companies → View Jobs,
        search using the company name.
      */

      if (companyFilter.trim()) {
        params.append(
          "keyword",
          companyFilter.trim()
        );
      } else if (keyword.trim()) {
        params.append(
          "keyword",
          keyword.trim()
        );
      }

      if (location.trim()) {
        params.append(
          "location",
          location.trim()
        );
      }

      const url =
        `http://127.0.0.1:5000/api/jobs?${params.toString()}`;

      console.log("Fetching:", url);

      const response = await fetch(url);

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Unable to fetch jobs"
        );
      }

      let results = data.results || [];

      /*
        Company filtering
      */

      if (companyFilter.trim()) {
        results = results.filter((job) => {
          const companyName =
            job.company?.display_name || "";

          return companyName
            .toLowerCase()
            .includes(
              companyFilter.toLowerCase()
            );
        });
      }

      setJobs(results);

    } catch (error) {
      console.error(
        "Jobs error:",
        error
      );

      setError(
        "Unable to load jobs"
      );

      setJobs([]);

    } finally {
      setLoading(false);
    }
  };

  // ================= INITIAL LOAD =================

  useEffect(() => {
    fetchJobs();
  }, []);

  // ================= SEARCH =================

  const handleSearch = () => {
    setCompanyFilter("");
    fetchJobs();
  };

  // ================= UI =================

  return (
    <main className="jobs-page">

      {/* ================= HERO ================= */}

      <section className="jobs-hero">

        <p className="eyebrow">
          FIND YOUR NEXT OPPORTUNITY
        </p>

        <h1>
          Find jobs that{" "}
          <span>fit you.</span>
        </h1>

        <p className="hero-text">
          Search real job opportunities by role
          and location.
        </p>

        {/* SEARCH */}

        <div className="jobs-search">

          <input
            type="text"
            placeholder="Job title or skill"
            value={keyword}
            onChange={(e) => {
              setKeyword(e.target.value);
              setCompanyFilter("");
            }}
          />

          <input
            type="text"
            placeholder="City or location"
            value={location}
            onChange={(e) =>
              setLocation(e.target.value)
            }
          />

          <button
            onClick={handleSearch}
          >
            Search Jobs
          </button>

        </div>

        {/* COMPANY FILTER MESSAGE */}

        {companyFilter && (
          <p
            style={{
              marginTop: "15px",
            }}
          >
            Showing jobs from:{" "}
            <strong>
              {companyFilter}
            </strong>
          </p>
        )}

      </section>

      {/* ================= RESULTS ================= */}

      <section className="jobs-results">

        <div className="results-header">

          <div>

            <p className="eyebrow">
              LIVE JOB OPPORTUNITIES
            </p>

            <h2>
              {loading
                ? "Finding jobs..."
                : `${jobs.length} jobs found`}
            </h2>

          </div>

        </div>

        {/* LOADING */}

        {loading && (
          <div className="job-message">
            Loading jobs...
          </div>
        )}

        {/* ERROR */}

        {error && (
          <div className="job-message error">
            {error}
          </div>
        )}

        {/* NO JOBS */}

        {!loading &&
          !error &&
          jobs.length === 0 && (
            <div className="job-message">
              No jobs found. Try another
              keyword or location.
            </div>
          )}

        {/* JOB LIST */}

        <div className="job-list">

          {jobs.map((job) => {

            const company =
              job.company?.display_name ||
              "Company";

            const locationName =
              job.location?.display_name ||
              "Location not specified";

            return (

              <article
                className="job-card"
                key={job.id}
              >

                {/* COMPANY LOGO */}

                <div className="company-logo">

                  {company
                    .charAt(0)
                    .toUpperCase()}

                </div>

                {/* JOB CONTENT */}

                <div className="job-content">

                  <p className="job-company">
                    {company}
                  </p>

                  <h3>
                    {job.title}
                  </h3>

                  {/* META */}

                  <div className="job-meta">

                    <span>
                      📍 {locationName}
                    </span>

                    <span>
                      ◷ {getJobType(job)}
                    </span>

                  </div>

                  {/* SALARY */}

                  <div className="job-salary">
                    {getSalary(job)}
                  </div>

                  {/* ACTIONS */}

                  <div className="job-actions">

                    {/* VIEW DETAILS */}

                    <Link
                      to={`/jobs/${job.id}`}
                      state={{
                        job: job,
                      }}
                      className="view-job-btn"
                    >
                      View Details →
                    </Link>

                    {/* APPLY */}

                    <a
                      href={
                        job.redirect_url || "#"
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="apply-job-btn"
                    >
                      Apply Now →
                    </a>

                  </div>

                </div>

              </article>
            );
          })}

        </div>

      </section>

    </main>
  );
}

export default Jobs;