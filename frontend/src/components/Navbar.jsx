import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  useEffect(() => {
    const handleUserLogin = () => {
      const storedUser = localStorage.getItem("user");

      setUser(
        storedUser ? JSON.parse(storedUser) : null
      );
    };

    window.addEventListener("userLogin", handleUserLogin);

    return () => {
      window.removeEventListener(
        "userLogin",
        handleUserLogin
      );
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="navbar-container">

        <Link to="/" className="navbar-logo">
          Job<span>Sphere</span>
        </Link>

        <nav className="navbar-links">
          <Link to="/jobs">Find Jobs</Link>
          <Link to="/internships">Internships</Link>
          <Link to="/companies">Companies</Link>

          {user && (
            <Link to="/saved-jobs">
              Saved Jobs
            </Link>
          )}
        </nav>

        <div className="navbar-actions">

          {user ? (
            <>
              <span className="user-name">
                👤 {user.full_name}
              </span>

              <button
                className="logout-btn"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="login-link"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="signup-link"
              >
                Sign Up
              </Link>
            </>
          )}

        </div>

      </div>
    </header>
  );
}

export default Navbar;