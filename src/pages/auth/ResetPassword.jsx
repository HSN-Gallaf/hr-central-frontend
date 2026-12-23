import { useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router";
import { resetPassword } from "../../services/authService";

const ResetPassword = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [submitting, setSubmitting] = useState(false);
  const linkToken = searchParams.get("token");

  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
    token: linkToken,
  });

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setSubmitting(true);
      await resetPassword({
        ...formData,
        token: formData.token || linkToken,
      });

      navigate("/sign-in");
    } catch (err) {
      console.log(`Error: ${err}`);
      setError(err?.response?.data?.message || "Failed to reset password.");
      setSubmitting(false);
    }
  }

  return (
    <main className="container page auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <span className="auth-eyebrow">HR Central</span>
          <h1>Reset Password</h1>
          <p>Choose a new password for your account.</p>
        </div>

        <form className="auth-form" autoComplete="off" onSubmit={handleSubmit}>
          {error && <p className="error">{error}</p>}

          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              autoComplete="off"
              id="password"
              value={formData.password}
              name="password"
              onChange={handleChange}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              autoComplete="off"
              id="confirmPassword"
              value={formData.confirmPassword}
              name="confirmPassword"
              onChange={handleChange}
              required
            />
          </div>

          <div className="auth-actions">
            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting ? "Resetting..." : "Reset Password"}
            </button>
          </div>
        </form>

        <div className="auth-footer">
          Remembered your password? <Link to="/sign-in">Sign In</Link>
        </div>
      </div>
    </main>
  );
};

export default ResetPassword;
