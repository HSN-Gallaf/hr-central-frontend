import { Link, useNavigate, useParams } from "react-router";
import { useEffect, useState } from "react";
import { getOneRequest, updateOneRequest } from "../../services/requestService";
import "./requests.css";

const UpdateRequest = () => {
  const navigate = useNavigate();
  const { requestId } = useParams();

  const [formData, setFormData] = useState({
    requestType: "",
    description: "",
    attachment: "",
  });

  const [error, setError] = useState("");

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const loadData = async () => {
    try {
      const request = await getOneRequest(requestId);

      setFormData({
        requestType: request.requestType,
        description: request.description,
        attachment: request.attachment || "",
      });
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  const handleSubmit = async (event) => {
    try {
      event.preventDefault();
      await updateOneRequest(requestId, formData);
      navigate("/requests/my-requests");
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  useEffect(() => {
    loadData();
  }, [requestId]);

  return (
    <div className="container page">
      <div className="request-page-header">
        <div>
          <h1>Update Request</h1>
          <p>Modify your request type or description before final review.</p>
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
              <p>Update the fields below and save your changes.</p>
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
              Edit Request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateRequest;
