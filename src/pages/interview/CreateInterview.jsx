import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { getAllCandidates } from "../../services/candidateService";
import { getAllVacancies } from "../../services/jobVacancyService";
import { getAllEmployees } from "../../services/employeeService";
import { createOneInterview } from "../../services/interviewService";

const CreateInterview = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    candidate: "",
    interviewer: "",
    jobVacancy: "",
    date: "",
    interviewType: "onsite",
    location: "",
    status: "scheduled",
    feedback: "",
  });
  const [candidates, setCandidates] = useState([]);
  const [vacancies, setVacancies] = useState([]);
  const [interviewers, setInterviewers] = useState([]);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const loadData = async () => {
    try {
      const [candidatesResponse, vacanciesResponse, employeesResponse] =
        await Promise.all([
          getAllCandidates(),
          getAllVacancies(),
          getAllEmployees(),
        ]);

      setCandidates(candidatesResponse);
      setVacancies(vacanciesResponse);
      setInterviewers(employeesResponse);
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  const handleSubmit = async (event) => {
    try {
      event.preventDefault();
      await createOneInterview(formData);
      navigate("/interviews");
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <main>
      <div>
        <h1>Create Interview</h1>
        <p>Schedule a new interview with a candidate.</p>
      </div>

      <div>
        <form onSubmit={handleSubmit}>
          {error && <p>{error}</p>}

          <div>
            <h2>Interview Details</h2>

            <div>
              <label htmlFor="candidate">Candidate</label>
              <select
                name="candidate"
                id="candidate"
                value={formData.candidate}
                onChange={handleChange}
              >
                <option value="">Select candidate</option>
                {candidates.length > 0
                  ? candidates.map((candidate) => (
                      <option key={candidate._id} value={candidate._id}>
                        {candidate.firstName} {candidate.lastName}
                      </option>
                    ))
                  : null}
              </select>
            </div>

            <div>
              <label htmlFor="jobVacancy">Job Vacancy</label>
              <select
                name="jobVacancy"
                id="jobVacancy"
                value={formData.jobVacancy}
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

            <div>
              <label htmlFor="interviewer">Interviewer</label>
              <select
                name="interviewer"
                id="interviewer"
                value={formData.interviewer}
                onChange={handleChange}
              >
                <option value="">Select interviewer</option>
                {interviewers.length > 0
                  ? interviewers.map((employee) => (
                      <option
                        key={employee._id}
                        value={
                          employee.user?._id || employee.user || employee._id
                        }
                      >
                        {employee.firstName} {employee.lastName}
                      </option>
                    ))
                  : null}
              </select>
            </div>

            <div>
              <label htmlFor="date">Date & Time</label>
              <input
                type="datetime-local"
                name="date"
                id="date"
                value={formData.date}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="interviewType">Interview Type</label>
              <select
                name="interviewType"
                id="interviewType"
                value={formData.interviewType}
                onChange={handleChange}
              >
                <option value="onsite">Onsite</option>
                <option value="online">Online</option>
              </select>
            </div>

            <div>
              <label htmlFor="location">Location / Meeting Link</label>
              <input
                type="text"
                name="location"
                id="location"
                value={formData.location}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="status">Status</label>
              <select
                name="status"
                id="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="scheduled">Scheduled</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
                <option value="no-show">No-show</option>
              </select>
            </div>

            <div>
              <label htmlFor="feedback">Feedback</label>
              <textarea
                name="feedback"
                id="feedback"
                value={formData.feedback}
                onChange={handleChange}
              />
            </div>
          </div>

          <div>
            <button type="submit">Create Interview</button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default CreateInterview;
