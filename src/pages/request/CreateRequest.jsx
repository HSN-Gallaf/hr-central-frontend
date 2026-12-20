import { Link, useNavigate } from "react-router";
import { createOneRequest } from "../../services/requestService";
import { useState } from "react";
import "./requests.css";

const CreateRequest = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    requestType: "",
    description: "",
    attachment: "",
  });

  const [error, setError] = useState("");

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    try {
      event.preventDefault();
      await createOneRequest(formData);
      navigate("/requests/my-requests");
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  return (
    <div className="container page">
      <div className="request-page-header">
        <div>
          <h1>Create Request</h1>
          <p>Submit a leave, compensation, or general HR request.</p>
        </div>

        <div className="request-header-actions">
          <Link to="/requests/my-requests" className="btn btn-secondary">
            My Requests
          </Link>
        </div>
      </div>

      <div className="card request-form-card">
        <form className="form request-form" onSubmit={handleSubmit}>
          {error && <p className="error">{error}</p>}

          <div className="request-form-section">
            <div className="request-section-header">
              <h2>Request Details</h2>
              <p>Select the request type and add a clear description.</p>
            </div>

            <div className="form-row">
              <div className="field">
                <label htmlFor="requestType">Request Type</label>
                <select
                  name="requestType"
                  id="requestType"
                  value={formData.requestType}
                  onChange={handleChange}
                >
                  <option value="">Select request type</option>
                  <option value="annual-leave">Annual Leave</option>
                  <option value="sick-leave">Sick Leave</option>
                  <option value="salary-increase">Salary Increase</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="field">
                <label htmlFor="description">Description</label>
                <input
                  type="text"
                  name="description"
                  id="description"
                  value={formData.description}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              Create Request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateRequest;
