import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { getAllVacancies } from "../../services/jobVacancyService";
import { createOneCandidate } from "../../services/candidateService";
import { useAuth } from "../../context/AuthContext";
import "./candidates.css";

const CreateCandidate = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const isJobSeeker = user?.role?.toLowerCase() === "job-seeker";
  const preselectedVacancyId = searchParams.get("vacancyId") || "";

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    cvImage: "",
    linkedinUrl: "",
    vacancyId: preselectedVacancyId,
  });
  const [vacancies, setVacancies] = useState([]);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const loadData = async () => {
    try {
      const vacanciesResponse = await getAllVacancies();
      setVacancies(vacanciesResponse);
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  const handleSubmit = async (event) => {
    try {
      event.preventDefault();
      await createOneCandidate(formData);
      navigate(isJobSeeker ? "/candidates/my-applications" : "/candidates");
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <main className="container page">
      <div className="candidate-page-header">
        <div>
          <h1>Apply for Job Vacancy</h1>
          <p>Fill out your details to submit your application.</p>
        </div>

        <div className="candidate-header-actions">
          <Link
            to={isJobSeeker ? "/job-vacancies" : "/candidates"}
            className="btn-secondary"
          >
            Back to List
          </Link>
        </div>
      </div>

      <div className="candidate-form-card">
        <form className="candidate-form" onSubmit={handleSubmit}>
          {error && <p className="candidate-error">{error}</p>}

          <div className="candidate-form-section">
            <div className="candidate-section-header">
              <h2>Candidate Information</h2>
              <p>Select the vacancy and provide your contact details.</p>
            </div>

            <div className="field">
              <label htmlFor="vacancyId">Job Vacancy</label>
              <select
                name="vacancyId"
                id="vacancyId"
                value={formData.vacancyId}
                onChange={handleChange}
              >
                <option value="">Select job vacancy</option>
                {vacancies.length > 0
                  ? vacancies.map((vacancy) => (
                      <option key={vacancy._id} value={vacancy._id}>
                        {vacancy.title}
                      </option>
                    ))
                  : null}
              </select>
            </div>

            <div className="form-row">
              <div className="field">
                <label htmlFor="firstName">First Name</label>
                <input
                  type="text"
                  name="firstName"
                  id="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                />
              </div>

              <div className="field">
                <label htmlFor="lastName">Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  id="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="field">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className="field">
                <label htmlFor="phone">Phone (8 digits)</label>
                <input
                  type="text"
                  name="phone"
                  id="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="field">
                <label htmlFor="cvImage">CV Image / URL</label>
                <input
                  type="text"
                  name="cvImage"
                  id="cvImage"
                  value={formData.cvImage}
                  onChange={handleChange}
                />
              </div>

              <div className="field">
                <label htmlFor="linkedinUrl">LinkedIn URL</label>
                <input
                  type="text"
                  name="linkedinUrl"
                  id="linkedinUrl"
                  value={formData.linkedinUrl}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary">
              Submit Application
            </button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default CreateCandidate;
