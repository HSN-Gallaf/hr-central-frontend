import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import {
  deleteOneVacancy,
  getOneVacancy,
} from "../../services/jobVacancyService";
import { useAuth } from "../../context/AuthContext";

const MANAGEMENT_ROLES = ["admin", "hr", "manager"];

const VacancyDetails = () => {
  const { vacancyId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const role = user?.role?.toLowerCase();
  const isManagement = MANAGEMENT_ROLES.includes(role);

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
    <div>
      <div>
        <div>
          <h1>Vacancy Details</h1>
          <p>
            {vacancy.title}
            {vacancy.position?.title ? ` · ${vacancy.position.title}` : ""}
          </p>
        </div>

        <div>
          <Link to="/job-vacancies">Back to List</Link>
          {isManagement && (
            <>
              <Link to={`/job-vacancies/${vacancy._id}/edit`}>
                Edit Vacancy
              </Link>
              <button type="button" onClick={handleDelete}>
                Delete Vacancy
              </button>
            </>
          )}
        </div>
      </div>

      {error && <p>{error}</p>}

      <div>
        <div>
          <h2>Overview</h2>
          <p>{vacancy.description}</p>

          <div>
            <div>
              <span>Position</span>
              <strong>{vacancy.position?.title}</strong>
            </div>
            <div>
              <span>Employment Type</span>
              <strong>{vacancy.employmentType}</strong>
            </div>
            <div>
              <span>Status</span>
              <strong>{vacancy.status}</strong>
            </div>
            <div>
              <span>Available Slots</span>
              <strong>{vacancy.availableSlots}</strong>
            </div>
            <div>
              <span>Salary Range</span>
              <strong>
                {vacancy.minSalary} - {vacancy.maxSalary}
              </strong>
            </div>
          </div>
        </div>

        {isManagement && (
          <div>
            <h2>Candidates ({vacancy.candidates?.length || 0})</h2>
            {vacancy.candidates?.length > 0 ? (
              <ul>
                {vacancy.candidates.map((candidate) => (
                  <li key={candidate._id || candidate}>
                    {candidate.firstName
                      ? `${candidate.firstName} ${candidate.lastName} (${candidate.email})`
                      : candidate}
                  </li>
                ))}
              </ul>
            ) : (
              <p>No candidates yet.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default VacancyDetails;
