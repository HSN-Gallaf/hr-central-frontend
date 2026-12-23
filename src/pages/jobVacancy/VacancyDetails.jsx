import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import {
  deleteOneVacancy,
  getOneVacancy,
} from "../../services/jobVacancyService";
import { useAuth } from "../../context/AuthContext";
import "./jobVacancies.css";

const MANAGEMENT_ROLES = ["admin", "hr", "manager"];

const getStatusBadgeClass = (status) => {
  if (status === "open") return "is-open";
  if (status === "paused") return "is-paused";
  if (status === "closed") return "is-closed";
  return "is-draft";
};

const VacancyDetails = () => {
  const { vacancyId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const role = user?.role?.toLowerCase();
  const isManagement = MANAGEMENT_ROLES.includes(role);
  const isJobSeeker = role === "job-seeker";

  const [vacancy, setVacancy] = useState({
    title: "",
    description: "",
    employmentType: "",
    minSalary: 0,
    maxSalary: 0,
    availableSlots: 0,
    position: null,
    status: "",
    candidates: [],
  });
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      const response = await getOneVacancy(vacancyId);
      setVacancy(response);
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteOneVacancy(vacancyId);
      navigate("/job-vacancies");
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  useEffect(() => {
    loadData();
  }, [vacancyId]);

  return (
    <div className="container page">
      <div className="vacancy-page-header">
        <div>
          <h1>Vacancy Details</h1>
          <p>
            {vacancy.title}
            {vacancy.position?.title ? ` · ${vacancy.position.title}` : ""}
          </p>
        </div>

        <div className="vacancy-header-actions">
          <Link to="/job-vacancies" className="btn-secondary">
            Back to List
          </Link>
          {isJobSeeker && (
            <Link
              to={`/candidates/create?vacancyId=${vacancy._id}`}
              className="btn-primary"
            >
              Apply
            </Link>
          )}
          {isManagement && (
            <>
              <Link
                to={`/job-vacancies/${vacancy._id}/edit`}
                className="btn-primary"
              >
                Edit Vacancy
              </Link>
              <button
                type="button"
                className="btn-danger"
                onClick={handleDelete}
              >
                Delete Vacancy
              </button>
            </>
          )}
        </div>
      </div>

      {error && <p className="vacancy-error">{error}</p>}

      <div className="vacancy-details-layout">
        <div className="vacancy-details-card">
          <div className="vacancy-card-header">
            <h2>Overview</h2>
            {vacancy.status && (
              <span
                className={`vacancy-status-badge ${getStatusBadgeClass(
                  vacancy.status,
                )}`}
              >
                {vacancy.status}
              </span>
            )}
          </div>

          <p className="vacancy-description">
            {vacancy.description || "No description provided."}
          </p>

          <div className="vacancy-details-grid">
            <div className="vacancy-detail-item">
              <span>Position</span>
              <strong>{vacancy.position?.title || "—"}</strong>
            </div>
            <div className="vacancy-detail-item">
              <span>Employment Type</span>
              <strong>{vacancy.employmentType || "—"}</strong>
            </div>
            <div className="vacancy-detail-item">
              <span>Available Slots</span>
              <strong>{vacancy.availableSlots ?? 0}</strong>
            </div>
            <div className="vacancy-detail-item">
              <span>Salary Range</span>
              <strong>
                {vacancy.minSalary} - {vacancy.maxSalary}
              </strong>
            </div>
          </div>
        </div>

        {isManagement && (
          <div className="vacancy-details-card">
            <div className="vacancy-card-header">
              <h2>Candidates ({vacancy.candidates?.length || 0})</h2>
              <Link
                to={`/interviews/${vacancyId}/create`}
                className="btn-primary"
              >
                + Create Interview
              </Link>
            </div>

            {vacancy.candidates?.length > 0 ? (
              <ul className="vacancy-candidate-list">
                {vacancy.candidates.map((candidate) => (
                  <li key={candidate._id || candidate}>
                    <span>
                      {candidate.firstName
                        ? `${candidate.firstName} ${candidate.lastName} (${candidate.email})`
                        : candidate}
                    </span>
                    <Link
                      to={`/candidates/${candidate._id || candidate}`}
                      className="vacancy-candidate-link"
                    >
                      Update Candidate
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="vacancy-description">No candidates yet.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default VacancyDetails;
