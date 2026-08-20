import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Companies.css";

function Companies() {
  const [companies, setCompanies] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = async () => {
    try {
      const response = await fetch(
       "http://127.0.0.1:5000/api/jobs?keyword=software&location="
      );

      const data = await response.json();

      const jobs = data.results || [];

      const companyMap = new Map();

      jobs.forEach((job) => {
        const companyName = job.company?.display_name;

        if (companyName && !companyMap.has(companyName)) {
          companyMap.set(companyName, {
            name: companyName,
            location:
              job.location?.display_name || "Location not specified",
            jobCount: 1,
          });
        } else if (companyName) {
          companyMap.get(companyName).jobCount += 1;
        }
      });

      setCompanies(Array.from(companyMap.values()));
    } catch (error) {
      console.error("Unable to load companies:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredCompanies = companies.filter((company) =>
    company.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="companies-page">

      <section className="companies-hero">
        <p className="eyebrow">EXPLORE EMPLOYERS</p>

        <h1>
          Discover <span>companies.</span>
        </h1>

        <p>
          Explore companies hiring across different roles and locations.
        </p>

        <input
          type="text"
          placeholder="Search companies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </section>

      <section className="companies-section">

        <div className="companies-heading">
          <p className="eyebrow">HIRING COMPANIES</p>

          <h2>
            {loading
              ? "Loading companies..."
              : `${filteredCompanies.length} companies`}
          </h2>
        </div>

        {loading ? (
          <div className="company-message">
            Loading companies...
          </div>
        ) : filteredCompanies.length === 0 ? (
          <div className="company-message">
            No companies found.
          </div>
        ) : (
          <div className="companies-grid">

            {filteredCompanies.map((company) => (
              <div
                className="company-card"
                key={company.name}
              >

                <div className="company-avatar">
                  {company.name.charAt(0).toUpperCase()}
                </div>

                <h3>{company.name}</h3>

                <p>📍 {company.location}</p>

                <span>
                  {company.jobCount} job
                  {company.jobCount !== 1 ? "s" : ""} available
                </span>

               <Link
  to={`/jobs?company=${encodeURIComponent(company.name)}`}
  className="company-view-jobs"
>
  View Jobs →
</Link>

              </div>
            ))}

          </div>
        )}

      </section>

    </main>
  );
}

export default Companies;