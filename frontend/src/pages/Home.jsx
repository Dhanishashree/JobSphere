import { useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");

  return (
    <main className="home">

      {/* ================= HERO ================= */}

      <section className="hero-section">

        <div className="hero-container">

          <div className="hero-badge">
            <span className="badge-dot"></span>
            REAL JOBS • REAL OPPORTUNITIES
          </div>

          <h1>
            Find work that
            <br />
            <span>moves you forward.</span>
          </h1>

          <p className="hero-description">
            Discover jobs and internships from companies around the world.
            Search smarter, explore opportunities, and take the next step
            in your career.
          </p>

          {/* Search */}

          <div className="home-search">

            {/* WHAT */}

            <div className="search-input-group">

              <span className="search-icon">
                ⌕
              </span>

              <div>

                <label>
                  WHAT
                </label>

                <input
                  type="text"
                  placeholder="Job title, skills or keywords"
                  value={keyword}
                  onChange={(e) =>
                    setKeyword(e.target.value)
                  }
                />

              </div>

            </div>

            <div className="search-line"></div>

            {/* WHERE */}

            <div className="search-input-group">

              <span className="location-icon">
                ⌖
              </span>

              <div>

                <label>
                  WHERE
                </label>

                <input
                  type="text"
                  placeholder="City, state or remote"
                  value={location}
                  onChange={(e) =>
                    setLocation(e.target.value)
                  }
                />

              </div>

            </div>

            {/* SEARCH BUTTON */}

            <Link
              to={`/jobs?keyword=${encodeURIComponent(
                keyword
              )}&location=${encodeURIComponent(
                location
              )}`}
              className="hero-search-button"
            >
              Search Jobs
            </Link>

          </div>

          {/* Popular */}

          <div className="popular-row">

            <span>
              Popular searches:
            </span>

            <Link to="/jobs?keyword=Software%20Developer">
              Software Developer
            </Link>

            <Link to="/jobs?keyword=Data%20Analyst">
              Data Analyst
            </Link>

            <Link to="/jobs?keyword=Web%20Developer">
              Web Developer
            </Link>

            <Link to="/internships">
              Internships
            </Link>

          </div>

        </div>

      </section>


      {/* ================= STATS ================= */}

      <section className="stats-section">

        <div className="stats-container">

          <div className="stat">

            <strong>
              Live
            </strong>

            <span>
              Job Opportunities
            </span>

          </div>

          <div className="stat">

            <strong>
              Global
            </strong>

            <span>
              Job Discovery
            </span>

          </div>

          <div className="stat">

            <strong>
              Easy
            </strong>

            <span>
              Application Tracking
            </span>

          </div>

          <div className="stat">

            <strong>
              Free
            </strong>

            <span>
              For Job Seekers
            </span>

          </div>

        </div>

      </section>


      {/* ================= CATEGORIES ================= */}

      <section className="categories-section">

        <div className="section-header">

          <div>

            <p className="section-label">
              EXPLORE BY CATEGORY
            </p>

            <h2>
              Find opportunities
              <br />
              that match your skills.
            </h2>

          </div>

          <Link
            to="/jobs"
            className="view-jobs"
          >
            View all jobs →
          </Link>

        </div>


        <div className="category-grid">

          {/* Technology */}

          <Link
            to="/jobs?keyword=Technology"
            className="category-card"
          >

            <div className="category-number">
              01
            </div>

            <div className="category-icon">
              ⌘
            </div>

            <h3>
              Technology
            </h3>

            <p>
              Software development, IT,
              engineering and more.
            </p>

            <span>
              Explore →
            </span>

          </Link>


          {/* Data */}

          <Link
            to="/jobs?keyword=Data"
            className="category-card"
          >

            <div className="category-number">
              02
            </div>

            <div className="category-icon">
              ◫
            </div>

            <h3>
              Data & Analytics
            </h3>

            <p>
              Data analysis, business
              intelligence and analytics.
            </p>

            <span>
              Explore →
            </span>

          </Link>


          {/* Design */}

          <Link
            to="/jobs?keyword=Design"
            className="category-card"
          >

            <div className="category-number">
              03
            </div>

            <div className="category-icon">
              ✦
            </div>

            <h3>
              Design
            </h3>

            <p>
              UI/UX, product design
              and creative opportunities.
            </p>

            <span>
              Explore →
            </span>

          </Link>


          {/* Marketing */}

          <Link
            to="/jobs?keyword=Marketing"
            className="category-card"
          >

            <div className="category-number">
              04
            </div>

            <div className="category-icon">
              ↗
            </div>

            <h3>
              Marketing
            </h3>

            <p>
              Marketing, sales,
              communications and growth roles.
            </p>

            <span>
              Explore →
            </span>

          </Link>

        </div>

      </section>


      {/* ================= WHY JOBSPHERE ================= */}

      <section className="why-section">

        <div className="why-container">

          <div className="why-content">

            <p className="section-label">
              WHY JOBSPHERE
            </p>

            <h2>
              Your career journey,
              <br />
              <span>
                all in one place.
              </span>
            </h2>

            <p>
              JobSphere brings job discovery and recruitment
              into one simple platform. Find opportunities,
              manage your applications, and build your
              professional profile.
            </p>

            <Link
              to="/jobs"
              className="primary-button"
            >
              Explore Jobs
            </Link>

          </div>


          <div className="feature-list">

            {/* Feature 1 */}

            <div className="feature-item">

              <div className="feature-icon">
                ⌕
              </div>

              <div>

                <h3>
                  Discover real opportunities
                </h3>

                <p>
                  Search current job listings from
                  external job sources in one
                  convenient place.
                </p>

              </div>

            </div>


            {/* Feature 2 */}

            <div className="feature-item">

              <div className="feature-icon">
                ♡
              </div>

              <div>

                <h3>
                  Save jobs you love
                </h3>

                <p>
                  Keep interesting opportunities
                  organized and easily return to
                  them later.
                </p>

              </div>

            </div>


            {/* Feature 3 */}

            <div className="feature-item">

              <div className="feature-icon">
                ✓
              </div>

              <div>

                <h3>
                  Track your applications
                </h3>

                <p>
                  Keep your job applications
                  organized and monitor their
                  progress.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= CTA ================= */}

      <section className="cta-section">

        <div className="cta-container">

          <p>
            READY FOR YOUR NEXT MOVE?
          </p>

          <h2>
            Your next opportunity
            <br />
            could be one search away.
          </h2>

          <Link
            to="/jobs"
            className="cta-button"
          >
            Start Exploring Jobs →
          </Link>

        </div>

      </section>

    </main>
  );
}

export default Home;