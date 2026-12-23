import { Link } from "react-router";
import { useAuth } from "../context/AuthContext";

import "./navbar.css";

const MANAGEMENT_ROLES = ["admin", "hr", "manager"];

function Navbar() {
  const { logout, user } = useAuth();
  const role = user?.role?.toLowerCase();
  const isManagement = MANAGEMENT_ROLES.includes(role);
  const isJobSeeker = role === "job-seeker";

  return (
    <nav className="sidebar">
      <Link to="/" className="sidebar-brand">
        <span className="sidebar-logo">◆</span>
        <span>HR Central</span>
      </Link>

      <div className="sidebar-links">
        {user && !isJobSeeker && (
          <div className="sidebar-group">
            <span className="sidebar-group-label">Main</span>
            {/* <Link to="/" className="sidebar-link">
              Homepage
            </Link> */}

            {isManagement && (
              <Link to="/dashboard" className="sidebar-link">
                Dashboard
              </Link>
            )}
          </div>
        )}

        {!user ? (
          <div className="sidebar-group">
            <span className="sidebar-group-label">Account</span>
            <Link to="/sign-up" className="sidebar-link">
              Sign Up
            </Link>
            <Link to="/sign-in" className="sidebar-link">
              Sign In
            </Link>
          </div>
        ) : isManagement ? (
          <>
            <div className="sidebar-group">
              <span className="sidebar-group-label">Organization</span>
              <Link to="/employees" className="sidebar-link">
                Employee List
              </Link>
              <Link to="/departments" className="sidebar-link">
                Department List
              </Link>
              <Link to="/positions" className="sidebar-link">
                Position List
              </Link>
            </div>

            <div className="sidebar-group">
              <span className="sidebar-group-label">Recruitment</span>
              <Link to="/job-vacancies" className="sidebar-link">
                Job Vacancies
              </Link>

              <Link to="/interviews" className="sidebar-link">
                Interviews
              </Link>
            </div>

            <div className="sidebar-group">
              <span className="sidebar-group-label">Requests</span>
              <Link to="/requests" className="sidebar-link">
                Request List
              </Link>
              <Link to="/requests/my-requests" className="sidebar-link">
                My Requests
              </Link>
            </div>

            <div className="sidebar-group">
              <span className="sidebar-group-label">Reviews</span>
              <Link to="/preformance-reviews" className="sidebar-link">
                Review List
              </Link>
              <Link
                to="/preformance-reviews/my-reviews"
                className="sidebar-link"
              >
                My Reviews
              </Link>
            </div>

            <button onClick={logout} className="sidebar-link sidebar-logout">
              Sign Out
            </button>
          </>
        ) : isJobSeeker ? (
          <>
            <div className="sidebar-group">
              <span className="sidebar-group-label">Recruitment</span>
              <Link to="/job-vacancies" className="sidebar-link">
                Job Vacancies
              </Link>
              <Link to="/candidates/my-applications" className="sidebar-link">
                My Applications
              </Link>
              <Link to="/interviews/my-interviews" className="sidebar-link">
                My Interviews
              </Link>
            </div>

            <button onClick={logout} className="sidebar-link sidebar-logout">
              Sign Out
            </button>
          </>
        ) : (
          <>
            <div className="sidebar-group">
              <span className="sidebar-group-label">My Workspace</span>
              <Link to="/requests/my-requests" className="sidebar-link">
                My Requests
              </Link>
              <Link
                to="/preformance-reviews/my-reviews"
                className="sidebar-link"
              >
                My Reviews
              </Link>
            </div>

            <button onClick={logout} className="sidebar-link sidebar-logout">
              Sign Out
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
