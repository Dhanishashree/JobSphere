import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Internships.css";

function Internships() {
  const [internships, setInternships] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchInternships = async () => {
    try {
      setLoading(true);
      setError("");

      const params = new URLSearchParams();

      const searchKeyword = keyword.trim()
        ? `${keyword.trim()} internship`
        : "internship";

      params.append("keyword", searchKeyword);

      if (location.trim()) {
        params.append("location", location.trim());
      }

      const response = await fetch(
        `http://127.0.0.1:5000/api/jobs?${params.toString()}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to fetch internships");
      }

      setInternships(data.results || []);
    } catch (err) {
      console.error(err);
      setError("Unable to load internships");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInternships();
  }, []);

  const getSalary = (job) => {
    if (job.salary_min && job.salary_max) {
      return `₹${Number(job.salary_min).toLocaleString()} – ₹${Number(
        job.salary_max
      ).toLocaleString()}`;
    }

    if (job.salary_min) {
      return `From ₹${Number(job.salary_min).toLocaleString()}`;
    }

    if (job.salary_max) {
      return `Up to ₹${Number(job.salary_max).toLocaleString()}`;
    }

    return "Salary not specified";
  };

  return (
    <main className="internships-page">

      <section className="internships-hero">
        <p className="eyebrow">CAREER STARTS HERE</p>

        <h1>
          Find your next{" "}
          <span>internship.</span>
        </h1>

        <p className="hero-text">
          Discover real internship opportunities that match your
          skills and career goals.
        </p>

        <div className="internship-search">

          <input
            type="text"
            placeholder="Role or skill"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />

          <input
            type="text"
            placeholder="City or remote"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />

          <button onClick={fetchInternships}>
            Search Internships
          </button>

        </div>
      </section>

      <section className="internships-results">

        <div className="results-header">
          <div>
            <p className="eyebrow">LIVE OPPORTUNITIES</p>
            <h2>
              {loading
                ? "Finding internships..."
                : `${internships.length} internships found`}
            </h2>
          </div>
        </div>

        {loading && (
          <div className="internship-message">
            Loading internships...
          </div>
        )}

        {error && (
          <div className="internship-message error">
            {error}
          </div>
        )}

        {!loading && !error && internships.length === 0 && (
          <div className="internship-message">
            No internships found. Try another keyword or location.
          </div>
        )}

        <div className="internship-list">

          {internships.map((job) => {

            const company =
              job.company?.display_name || "Company";

            const locationName =
              job.location?.display_name ||
              "Location not specified";

            return (
              <article
                className="internship-card"
                key={job.id}
              >

                <div className="company-logo">
                  {company.charAt(0).toUpperCase()}
                </div>

                <div className="internship-content">

                  <p className="internship-company">
                    {company}
                  </p>

                  <h3>{job.title}</h3>

                  <div className="internship-meta">
                    <span>📍 {locationName}</span>
                    <span>◷ Internship</span>
                  </div>

                  <div className="internship-salary">
                    {getSalary(job)}
                  </div>

                  <div className="internship-actions">

                    <Link
                      to={`/jobs/${job.id}`}
                      state={{ job }}
                      className="view-internship-btn"
                    >
                      View Details →
                    </Link>

                    <a
                      href={job.redirect_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="apply-internship-btn"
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

export default Internships;