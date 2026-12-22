import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { getAllPositions } from "../../services/positionService";
import {
  getOneVacancy,
  updateOneVacancy,
} from "../../services/jobVacancyService";
import "./jobVacancies.css";

const UpdateVacancy = () => {
  const { vacancyId } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    employmentType: "",
    minSalary: 0,
    maxSalary: 0,
    availableSlots: 1,
    position: "",
    status: "open",
  });
  const [positions, setPositions] = useState([]);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const loadData = async () => {
    try {
      const [vacancyResponse, positionsResponse] = await Promise.all([
        getOneVacancy(vacancyId),
        getAllPositions(),
      ]);

      setFormData({
        title: vacancyResponse.title || "",
        description: vacancyResponse.description || "",
        employmentType: vacancyResponse.employmentType || "",
        minSalary: vacancyResponse.minSalary ?? 0,
        maxSalary: vacancyResponse.maxSalary ?? 0,
        availableSlots: vacancyResponse.availableSlots ?? 1,
        position:
          vacancyResponse.position?._id || vacancyResponse.position || "",
        status: vacancyResponse.status || "open",
      });
      setPositions(positionsResponse);
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  const handleSubmit = async (event) => {
    try {
      event.preventDefault();
      await updateOneVacancy(vacancyId, formData);
      navigate(`/job-vacancies/${vacancyId}`);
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
          <h1>Update Job Vacancy</h1>
          <p>Update opening details, compensation, or status.</p>
        </div>

        <div className="vacancy-header-actions">
          <Link to={`/job-vacancies/${vacancyId}`} className="btn-secondary">
            Back to Details
          </Link>
        </div>
      </div>

      <div className="vacancy-form-card">
        <form className="vacancy-form" onSubmit={handleSubmit}>
          {error && <p className="vacancy-error">{error}</p>}

          <div className="vacancy-form-section">
            <div className="vacancy-section-header">
              <h2>Vacancy Details</h2>
              <p>Update the role title, description, position, or status.</p>
            </div>

            <div className="form-row">
              <div className="field">
                <label htmlFor="title">Title</label>
                <input
                  type="text"
                  name="title"
                  id="title"
                  value={formData.title}
                  onChange={handleChange}
                />
              </div>

              <div className="field">
                <label htmlFor="position">Position</label>
                <select
                  name="position"
                  id="position"
                  value={formData.position}
                  onChange={handleChange}
                >
                  <option value="">Select position</option>
                  {positions.length > 0
                    ? positions.map((position) => (
                        <option key={position._id} value={position._id}>
                          {position.title}
                        </option>
                      ))
                    : null}
                </select>
              </div>
            </div>

            <div className="field">
              <label htmlFor="description">Description</label>
              <textarea
                name="description"
                id="description"
                value={formData.description}
                onChange={handleChange}
              />
            </div>

            <div className="form-row">
              <div className="field">
                <label htmlFor="employmentType">Employment Type</label>
                <select
                  name="employmentType"
                  id="employmentType"
                  value={formData.employmentType}
                  onChange={handleChange}
                >
                  <option value="">Select employment type</option>
                  <option value="full-time">Full-time</option>
                  <option value="part-time">Part-time</option>
                  <option value="contract">Contract</option>
                  <option value="internship">Internship</option>
                  <option value="remote">Remote</option>
                </select>
              </div>

              <div className="field">
                <label htmlFor="status">Status</label>
                <select
                  name="status"
                  id="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="draft">Draft</option>
                  <option value="open">Open</option>
                  <option value="paused">Paused</option>
                  <option value="closed">Closed</option>
                </select>
              </div>
            </div>
          </div>

          <div className="vacancy-form-section">
            <div className="vacancy-section-header">
              <h2>Compensation &amp; Slots</h2>
              <p>Adjust the salary range and open slot count.</p>
            </div>

            <div className="form-row form-row--3">
              <div className="field">
                <label htmlFor="minSalary">Min Salary</label>
                <input
                  type="number"
                  name="minSalary"
                  id="minSalary"
                  value={formData.minSalary}
                  onChange={handleChange}
                />
              </div>

              <div className="field">
                <label htmlFor="maxSalary">Max Salary</label>
                <input
                  type="number"
                  name="maxSalary"
                  id="maxSalary"
                  value={formData.maxSalary}
                  onChange={handleChange}
                />
              </div>

              <div className="field">
                <label htmlFor="availableSlots">Available Slots</label>
                <input
                  type="number"
                  name="availableSlots"
                  id="availableSlots"
                  value={formData.availableSlots}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary">
              Update Job Vacancy
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateVacancy;
