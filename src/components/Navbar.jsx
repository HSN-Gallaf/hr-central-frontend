import { Link } from "react-router";
import { useAuth } from "../context/AuthContext";

import "./navbar.css";

function Navbar() {
  const { logout, user } = useAuth();

  return (
    <nav className="sidebar">
      <Link to="/" className="sidebar-brand">
        <span className="sidebar-logo">◆</span>
        <span>HR Central</span>
      </Link>

      <div className="sidebar-links">
        <Link to="/" className="sidebar-link">
          Homepage
        </Link>

        {user ? (
          <>
            <Link to="/dashboard" className="sidebar-link">
              Dashboard
            </Link>

            <button onClick={logout} className="sidebar-link sidebar-logout">
              Sign Out
            </button>
          </>
        ) : (
          <>
            <Link to="/sign-up" className="sidebar-link">
              Sign Up
            </Link>

            <Link to="/sign-in" className="sidebar-link">
              Sign In
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
