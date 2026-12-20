import { useEffect, useState } from "react";
import { getOneRequest, reviewRequest } from "../../services/requestService";
import { Link, useNavigate, useParams } from "react-router";
import "./requests.css";

const ReviewRequest = () => {
  const navigate = useNavigate();
  const { requestId } = useParams();

  const [formData, setFormData] = useState({
    status: "pending",
    reviewComment: "",
  });

  const [error, setError] = useState("");

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const loadData = async () => {
    try {
      const request = await getOneRequest(requestId);

      setFormData({
        status: request.status,
        reviewComment: request.reviewComment || "",
      });
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  const handleSubmit = async (event) => {
    try {
      event.preventDefault();
      await reviewRequest(requestId, formData);
      navigate("/requests");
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
          <h1>Review Request</h1>
          <p>Approve, reject, or leave feedback on this request.</p>
        </div>

        <div className="request-header-actions">
          <Link to="/requests" className="btn btn-secondary">
            Back to List
          </Link>
        </div>
      </div>

      <div className="card request-form-card">
        <form className="form request-form" onSubmit={handleSubmit}>
          {error && <p className="error">{error}</p>}

          <div className="request-form-section">
            <div className="request-section-header">
              <h2>Review Decision</h2>
              <p>Choose a status and optional comment for the employee.</p>
            </div>

            <div className="form-row">
              <div className="field">
                <label htmlFor="status">Status</label>
                <select
                  name="status"
                  id="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>

              <div className="field">
                <label htmlFor="reviewComment">Review Comment</label>
                <input
                  type="text"
                  name="reviewComment"
                  id="reviewComment"
                  value={formData.reviewComment}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              Submit Review
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReviewRequest;
