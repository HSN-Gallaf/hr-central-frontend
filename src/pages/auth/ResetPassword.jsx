import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { resetPassword } from "../../services/authService";

const ResetPassword = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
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
  }
  async function handleSubmit(event) {
    event.preventDefault();
    try {
      const response = await resetPassword(formData);

      navigate("/sign-in");
    } catch (err) {
      console.log(`Error: ${err}`);
      setError(err?.response?.data?.message);
    }
  }

  return (
    <main>
      <h1>Reset Password</h1>
      <p className="error">{error}</p>
      <form autoComplete="off" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="password">Password:</label>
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
        <div>
          <label htmlFor="confirmPassword">Confirm Password:</label>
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
        <div>
          <button>Reset Password</button>
          <button onClick={() => navigate("/")}>Cancel</button>
        </div>
      </form>
    </main>
  );
};

export default ResetPassword;
