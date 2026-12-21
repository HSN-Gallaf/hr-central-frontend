import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { signIn } from "../../services/authService";
import { useAuth } from "../../context/AuthContext";
import "./auth.css";

const SignInForm = () => {
  const { setUser } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      setError("");
      const signedInUser = await signIn(formData);

      setUser(signedInUser);
      navigate("/dashboard");
    } catch (err) {
      console.log(`Error: ${err}`);
      setError(err?.response?.data?.message || "Invalid username or password.");
    }
  }

  return (
    <main className="container page auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <span className="auth-eyebrow">HR Central</span>
          <h1>Sign In</h1>
          <p>Enter your credentials to access your workspace.</p>
        </div>

        <form className="auth-form" autoComplete="off" onSubmit={handleSubmit}>
          {error && <p className="error">{error}</p>}

          <div className="field">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              autoComplete="off"
              id="username"
              value={formData.username}
              name="username"
              onChange={handleChange}
              required
            />
          </div>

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

          <div className="auth-actions">
            <button type="submit" className="btn-primary">
              Sign In
            </button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default SignInForm;
