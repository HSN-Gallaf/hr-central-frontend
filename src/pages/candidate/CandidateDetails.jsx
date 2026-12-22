import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import {
  deleteOneCandidate,
  getOneCandidate,
  updateCandidateStatus,
} from "../../services/candidateService";
import { useAuth } from "../../context/AuthContext";
import "./candidates.css";

const MANAGEMENT_ROLES = ["admin", "hr", "manager"];

const getStatusBadgeClass = (status) => {
  if (status === "hired") return "is-hired";
  if (status === "rejected") return "is-rejected";
  return "is-applied";
};

const CandidateDetails = () => {
  const { candidateId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const role = user?.role?.toLowerCase();
  const isManagement = MANAGEMENT_ROLES.includes(role);

  const [candidate, setCandidate] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    cvImage: "",
    linkedinUrl: "",
    status: "applied",
  });
  const [status, setStatus] = useState("applied");
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      const response = await getOneCandidate(candidateId);
      setCandidate(response);
      setStatus(response.status || "applied");
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  const handleStatusUpdate = async (event) => {
    try {
      event.preventDefault();
      const updated = await updateCandidateStatus(candidateId, { status });
      setCandidate(updated);
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteOneCandidate(candidateId);
      navigate(isManagement ? "/candidates" : "/candidates/my-applications");
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  useEffect(() => {
    loadData();
  }, [candidateId]);

  return (
    <div className="container page">
      <div className="candidate-page-header">
        <div>
          <h1>Candidate Details</h1>
          <p>
            {candidate.firstName} {candidate.lastName}
          </p>
        </div>

        <div className="candidate-header-actions">
          <Link
            to={isManagement ? "/candidates" : "/candidates/my-applications"}
            className="btn-secondary"
          >
            Back to List
          </Link>
          <Link
            to={`/candidates/${candidate._id}/edit`}
            className="btn-primary"
          >
            Edit Candidate
          </Link>
          <button type="button" className="btn-danger" onClick={handleDelete}>
            Delete Candidate
          </button>
        </div>
      </div>

      {error && <p className="candidate-error">{error}</p>}

      <div className="candidate-details-layout">
        <div className="candidate-details-card">
          <div className="candidate-card-header">
            <h2>Information</h2>
            {candidate.status && (
              <span
                className={`candidate-status-badge ${getStatusBadgeClass(
                  candidate.status,
                )}`}
              >
                {candidate.status}
              </span>
            )}
          </div>

          <div className="candidate-details-grid">
            <div className="candidate-detail-item">
              <span>Full Name</span>
              <strong>
                {candidate.firstName} {candidate.lastName}
              </strong>
            </div>
            <div className="candidate-detail-item">
              <span>Email</span>
              <strong>{candidate.email || "—"}</strong>
            </div>
            <div className="candidate-detail-item">
              <span>Phone</span>
              <strong>{candidate.phone || "—"}</strong>
            </div>
            <div className="candidate-detail-item">
              <span>CV Image / URL</span>
              <strong>{candidate.cvImage || "N/A"}</strong>
            </div>
            <div className="candidate-detail-item">
              <span>LinkedIn URL</span>
              <strong>{candidate.linkedinUrl || "N/A"}</strong>
            </div>
          </div>
        </div>

        {isManagement && (
          <div className="candidate-details-card">
            <h2>Update Status</h2>
            <form
              className="candidate-form candidate-status-form"
              onSubmit={handleStatusUpdate}
            >
              <div className="field">
                <label htmlFor="status">Status</label>
                <select
                  name="status"
                  id="status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="applied">Applied</option>
                  <option value="hired">Hired</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
              <button type="submit" className="btn-primary">
                Save Status
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default CandidateDetails;
