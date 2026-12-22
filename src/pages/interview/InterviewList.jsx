import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getAllInterviews } from "../../services/interviewService";
import "./interviews.css";

const getStatusBadgeClass = (status) => {
  if (status === "completed") return "is-completed";
  if (status === "cancelled") return "is-cancelled";
  if (status === "no-show") return "is-no-show";
  return "is-scheduled";
};

const InterviewList = () => {
  const [interviews, setInterviews] = useState([]);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      const response = await getAllInterviews();
      setInterviews(response);
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="container page">
      <div className="interview-page-header">
        <div>
          <h1>Interviews</h1>
          <p>View and manage scheduled candidate interviews.</p>
        </div>

        <div className="interview-header-actions">
          <Link to="/interviews/create" className="btn-primary">
            + Create Interview
          </Link>
        </div>
      </div>

      {error && <p className="interview-error">{error}</p>}

      {interviews.length > 0 ? (
        <div className="interview-grid">
          {interviews.map((interview) => (
            <div key={interview._id} className="interview-card">
              <div className="interview-card-header">
                <h2>
                  {interview.candidate?.firstName}{" "}
                  {interview.candidate?.lastName}
                </h2>
                <span
                  className={`interview-status-badge ${getStatusBadgeClass(
                    interview.status,
                  )}`}
                >
                  {interview.status}
                </span>
              </div>

              <div className="interview-card-details">
                <p>
                  <span>Job Vacancy</span>
                  <strong>{interview.jobVacancy?.title || "—"}</strong>
                </p>
                <p>
                  <span>Interviewer</span>
                  <strong>
                    {interview.interviewer?.username ||
                      interview.interviewer?.email ||
                      interview.interviewer?._id ||
                      "—"}
                  </strong>
                </p>
                <p>
                  <span>Date</span>
                  <strong>
                    {interview.date
                      ? new Date(interview.date).toLocaleString()
                      : "—"}
                  </strong>
                </p>
                <p>
                  <span>Type</span>
                  <strong>{interview.interviewType || "—"}</strong>
                </p>
              </div>

              <div className="interview-card-footer">
                <Link
                  to={`/interviews/${interview._id}`}
                  className="interview-action-link"
                >
                  See Interview Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="interview-empty-state">
          <p>No interviews found.</p>
        </div>
      )}
    </div>
  );
};

export default InterviewList;
