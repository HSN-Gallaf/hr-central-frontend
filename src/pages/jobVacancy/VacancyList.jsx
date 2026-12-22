import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getAllVacancies } from "../../services/jobVacancyService";
import { useAuth } from "../../context/AuthContext";
import "./jobVacancies.css";

const MANAGEMENT_ROLES = ["admin", "hr", "manager"];

const getStatusBadgeClass = (status) => {
  if (status === "open") return "is-open";
  if (status === "paused") return "is-paused";
  if (status === "closed") return "is-closed";
  return "is-draft";
};

const VacancyList = () => {
  const { user } = useAuth();
  const role = user?.role?.toLowerCase();
  const isManagement = MANAGEMENT_ROLES.includes(role);

  const [vacancies, setVacancies] = useState([]);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      const vacanciesResponse = await getAllVacancies();
      setVacancies(vacanciesResponse);
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="container page">
      <div className="vacancy-page-header">
        <div>
          <h1>Job Vacancies</h1>
          <p>Browse open roles and manage applicants.</p>
        </div>

        {isManagement && (
          <div className="vacancy-header-actions">
            <Link to="/job-vacancies/create" className="btn-primary">
              + Create Vacancy
            </Link>
          </div>
        )}
      </div>

      {error && <p className="vacancy-error">{error}</p>}

      {vacancies.length > 0 ? (
        <div className="vacancy-grid">
          {vacancies.map((vacancy) => (
            <div key={vacancy._id} className="vacancy-card">
              <div className="vacancy-card-header">
                <h2>{vacancy.title}</h2>
                <span
                  className={`vacancy-status-badge ${getStatusBadgeClass(
                    vacancy.status,
                  )}`}
                >
                  {vacancy.status}
                </span>
              </div>

              <div className="vacancy-card-details">
                <p>
                  <span>Position</span>
                  <strong>{vacancy.position?.title || "—"}</strong>
                </p>
                <p>
                  <span>Employment Type</span>
                  <strong>{vacancy.employmentType || "—"}</strong>
                </p>
                <p>
                  <span>Slots</span>
                  <strong>{vacancy.availableSlots ?? 0}</strong>
                </p>
                <p>
                  <span>Applicants</span>
                  <strong>{vacancy.candidates?.length || 0}</strong>
                </p>
              </div>

              <div className="vacancy-card-footer">
                <Link
                  to={`/job-vacancies/${vacancy._id}`}
                  className="vacancy-action-link"
                >
                  See Vacancy Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="vacancy-empty-state">
          <p>No job vacancies found.</p>
        </div>
      )}
    </div>
  );
};

export default VacancyList;
