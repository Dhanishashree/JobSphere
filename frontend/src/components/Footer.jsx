import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            Job<span>Sphere</span>
          </Link>

          <p>
            Find jobs, internships and career opportunities
            that match your goals.
          </p>
        </div>

        <div className="footer-links">
          <h3>Explore</h3>

          <Link to="/jobs">Find Jobs</Link>
          <Link to="/internships">Internships</Link>
          <Link to="/companies">Companies</Link>
          <Link to="/saved-jobs">Saved Jobs</Link>
        </div>

        <div className="footer-links">
          <h3>Account</h3>

          <Link to="/login">Login</Link>
          <Link to="/register">Sign Up</Link>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 JobSphere. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;