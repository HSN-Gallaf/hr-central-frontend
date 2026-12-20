import { useEffect, useState } from "react";
import { getMyRequests } from "../../services/requestService";
import { Link } from "react-router";
import "./requests.css";

const getStatusBadgeClass = (status) => {
  if (status === "approved") return "is-approved";
  if (status === "rejected") return "is-rejected";
  return "is-pending";
};

const MyRequests = () => {
  const [requests, setRequests] = useState([]);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      const response = await getMyRequests();

      setRequests(response);
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="container page">
      <div className="request-page-header">
        <div>
          <h1>My Requests</h1>
          <p>
            Track the status and review comments of your submitted requests.
          </p>
        </div>

        <div className="request-header-actions">
          <Link to="/requests/create" className="btn btn-primary">
            + Create Request
          </Link>
        </div>
      </div>

      {error && <p className="request-list-error">{error}</p>}

      {requests.length > 0 ? (
        <div className="request-grid">
          {requests.map((request) => (
            <div key={request._id} className="request-card">
              <div className="request-card-header">
                <h2>{request.requestType.replace("-", " ")}</h2>
                <span
                  className={`request-status-badge ${getStatusBadgeClass(
                    request.status,
                  )}`}
                >
                  {request.status}
                </span>
              </div>

              <div className="request-card-details">
                <p>
                  <span>Description</span>
                  <strong>{request.description || "—"}</strong>
                </p>
                <p>
                  <span>Reviewer</span>
                  <strong>{request.reviewer?.username || "Pending"}</strong>
                </p>
                <p>
                  <span>Review Comment</span>
                  <strong>{request.reviewComment || "—"}</strong>
                </p>
              </div>

              <div className="request-card-footer">
                <Link
                  to={`/requests/${request._id}/edit`}
                  className="request-action-link"
                >
                  Edit Request
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="request-empty-state">
          <p>No requests submitted yet.</p>
        </div>
      )}
    </div>
  );
};

export default MyRequests;
