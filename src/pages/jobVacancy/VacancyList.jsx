import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getAllVacancies } from "../../services/jobVacancyService";
import { useAuth } from "../../context/AuthContext";

const MANAGEMENT_ROLES = ["admin", "hr", "manager"];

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
    <div>
      <div>
        <div>
          <h1>Job Vacancies</h1>
          <p>Browse open roles and manage applicants.</p>
        </div>

        {isManagement && (
          <Link to="/job-vacancies/create">+ Create Vacancy</Link>
        )}
      </div>

      {error && <p>{error}</p>}

      {vacancies.length > 0 ? (
        <div>
          {vacancies.map((vacancy) => (
            <div key={vacancy._id}>
              <div>
                <h2>{vacancy.title}</h2>
                <span>{vacancy.status}</span>
              </div>

              <div>
                <p>
                  <span>Position: </span>
                  <strong>{vacancy.position?.title}</strong>
                </p>
                <p>
                  <span>Employment Type: </span>
                  <strong>{vacancy.employmentType}</strong>
                </p>
                <p>
                  <span>Slots: </span>
                  <strong>{vacancy.availableSlots}</strong>
                </p>
                <p>
                  <span>Applicants: </span>
                  <strong>{vacancy.candidates?.length || 0}</strong>
                </p>
              </div>

              <div>
                <Link to={`/job-vacancies/${vacancy._id}`}>
                  See Vacancy Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div>
          <p>No job vacancies found.</p>
        </div>
      )}
    </div>
  );
};

export default VacancyList;
