import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { signUp } from "../../services/authService";
import "./auth.css";

function Signup() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    passwordConf: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const { username, password, passwordConf } = formData;

  function handleChange(event) {
    setError("");
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      setSubmitting(true);
      await signUp(formData);
      navigate("/sign-in");
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to create account.");
      setSubmitting(false);
    }
  }

  function isFormInvalid() {
    return !(username && password && password === passwordConf);
  }

  return (
    <main className="container page auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <span className="auth-eyebrow">HR Central</span>
          <h1>Sign Up</h1>
          <p>Create your account to get started.</p>
        </div>

        <form className="auth-form" autoComplete="off" onSubmit={handleSubmit}>
          {error && <p className="error">{error}</p>}

          <div className="field">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              value={username}
              name="username"
              onChange={handleChange}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              name="password"
              onChange={handleChange}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="confirm">Confirm Password</label>
            <input
              type="password"
              id="confirm"
              value={passwordConf}
              name="passwordConf"
              onChange={handleChange}
              required
            />
          </div>

          <div className="auth-actions">
            <button
              type="submit"
              className="btn-primary"
              disabled={isFormInvalid() || submitting}
            >
              {submitting ? "Signing up..." : "Sign Up"}
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => navigate("/")}
            >
              Cancel
            </button>
          </div>
        </form>

        <div className="auth-footer">
          Already have an account? <Link to="/sign-in">Sign In</Link>
        </div>
      </div>
    </main>
  );
}

export default Signup;
