import { useAuth } from "../context/AuthContext";
import "./homepage.css";

function Homepage() {
  const { user } = useAuth();
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="container page home-page">
      <div className="home-card">
        <span className="home-eyebrow">HR Central</span>

        <h1>Welcome{user?.username ? `, ${user.username}` : ""}</h1>

        <p className="home-description">
          Your unified platform where teams thrive and careers begin. Manage
          daily HR operations or explore your next opportunity—all in one place.
        </p>

        <div className="home-meta">
          <div className="home-meta-item">
            <span>For Teams &amp; HR</span>
            <strong>Manage HR tasks</strong>
          </div>
          <div className="home-meta-item">
            <span>For Job Seekers</span>
            <strong>Browse open roles &amp; apply directly</strong>
          </div>
        </div>

        <div className="home-footer">
          <span className="home-date">{today}</span>
          <p className="home-hint">
            Use the side navigation bar to open your modules.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Homepage;
