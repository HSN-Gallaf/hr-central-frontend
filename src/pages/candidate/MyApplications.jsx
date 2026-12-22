import { useEffect, useState } from "react";
import { Link } from "react-router";
import {
  deleteOneCandidate,
  getMyCandidates,
} from "../../services/candidateService";
import "./candidates.css";

const getStatusBadgeClass = (status) => {
  if (status === "hired") return "is-hired";
  if (status === "rejected") return "is-rejected";
  return "is-applied";
};

const MyApplications = () => {
  const [applications, setApplications] = useState([]);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      const response = await getMyCandidates();
      setApplications(response);
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  const handleDelete = async (candidateId) => {
    try {
      await deleteOneCandidate(candidateId);
      setApplications((prev) =>
        prev.filter((application) => application._id !== candidateId),
      );
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="container page">
      <div className="candidate-page-header">
        <div>
          <h1>My Applications</h1>
          <p>View, update, or withdraw your job applications.</p>
        </div>

        <div className="candidate-header-actions">
          <Link to="/job-vacancies" className="btn-primary">
            Browse Vacancies
          </Link>
        </div>
      </div>

      {error && <p className="candidate-error">{error}</p>}

      {applications.length > 0 ? (
        <div className="candidate-grid">
          {applications.map((application) => (
            <div key={application._id} className="candidate-card">
              <div className="candidate-card-header">
                <h2>
                  {application.firstName} {application.lastName}
                </h2>
                <span
                  className={`candidate-status-badge ${getStatusBadgeClass(
                    application.status,
                  )}`}
                >
                  {application.status}
                </span>
              </div>

              <div className="candidate-card-details">
                <p>
                  <span>Email</span>
                  <strong>{application.email || "—"}</strong>
                </p>
                <p>
                  <span>Phone</span>
                  <strong>{application.phone || "—"}</strong>
                </p>
              </div>

              <div className="candidate-card-footer">
                <Link
                  to={`/candidates/${application._id}`}
                  className="candidate-action-link"
                >
                  View
                </Link>
                <Link
                  to={`/candidates/${application._id}/edit`}
                  className="candidate-action-link"
                >
                  Edit
                </Link>
                <button
                  type="button"
                  className="candidate-action-btn is-danger"
                  onClick={() => handleDelete(application._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="candidate-empty-state">
          <p>You have not submitted any applications yet.</p>
          <Link to="/job-vacancies" className="btn-primary">
            Browse Job Vacancies
          </Link>
        </div>
      )}
    </div>
  );
};

export default MyApplications;
