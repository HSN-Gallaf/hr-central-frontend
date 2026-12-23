import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import {
  deleteOneInterview,
  getOneInterview,
} from "../../services/interviewService";
import { useAuth } from "../../context/AuthContext";
import "./interviews.css";

const MANAGEMENT_ROLES = ["admin", "hr", "manager"];

const getStatusBadgeClass = (status) => {
  if (status === "completed") return "is-completed";
  if (status === "cancelled") return "is-cancelled";
  if (status === "no-show") return "is-no-show";
  return "is-scheduled";
};

const InterviewDetails = () => {
  const { interviewId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const role = user?.role?.toLowerCase();
  const isManagement = MANAGEMENT_ROLES.includes(role);
  const isJobSeeker = role === "job-seeker";

  const [interview, setInterview] = useState({
    candidate: null,
    interviewer: null,
    jobVacancy: null,
    date: "",
    interviewType: "",
    location: "",
    status: "",
    feedback: "",
  });
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      const response = await getOneInterview(interviewId);
      setInterview(response);
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteOneInterview(interviewId);
      navigate("/interviews");
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  useEffect(() => {
    loadData();
  }, [interviewId]);

  return (
    <div className="container page">
      <div className="interview-page-header">
        <div>
          <h1>Interview Details</h1>
          <p>
            {interview.candidate?.firstName} {interview.candidate?.lastName}
            {interview.jobVacancy?.title
              ? ` · ${interview.jobVacancy.title}`
              : ""}
          </p>
        </div>

        <div className="interview-header-actions">
          <Link
            to={isJobSeeker ? "/interviews/my-interviews" : "/interviews"}
            className="btn-secondary"
          >
            Back to List
          </Link>
          {isManagement && (
            <>
              <Link
                to={`/interviews/${interview._id}/edit`}
                className="btn-primary"
              >
                Edit Interview
              </Link>
              <button
                type="button"
                className="btn-danger"
                onClick={handleDelete}
              >
                Delete Interview
              </button>
            </>
          )}
        </div>
      </div>

      {error && <p className="interview-error">{error}</p>}

      <div className="interview-details-layout">
        <div className="interview-details-card">
          <div className="interview-card-header">
            <h2>Overview</h2>
            {interview.status && (
              <span
                className={`interview-status-badge ${getStatusBadgeClass(
                  interview.status,
                )}`}
              >
                {interview.status}
              </span>
            )}
          </div>

          <div className="interview-details-grid">
            <div className="interview-detail-item">
              <span>Candidate</span>
              <strong>
                {interview.candidate?.firstName} {interview.candidate?.lastName}
              </strong>
            </div>
            <div className="interview-detail-item">
              <span>Job Vacancy</span>
              <strong>{interview.jobVacancy?.title || "—"}</strong>
            </div>
            <div className="interview-detail-item">
              <span>Interviewer</span>
              <strong>
                {interview.interviewer?.username ||
                  interview.interviewer?.email ||
                  interview.interviewer?._id ||
                  "—"}
              </strong>
            </div>
            <div className="interview-detail-item">
              <span>Date &amp; Time</span>
              <strong>
                {interview.date
                  ? new Date(interview.date).toLocaleString()
                  : "—"}
              </strong>
            </div>
            <div className="interview-detail-item">
              <span>Interview Type</span>
              <strong>{interview.interviewType || "—"}</strong>
            </div>
            <div className="interview-detail-item">
              <span>Location / Link</span>
              <strong>{interview.location || "—"}</strong>
            </div>
          </div>
        </div>

        <div className="interview-details-card">
          <h2>Feedback</h2>
          <p className="interview-feedback">
            {interview.feedback || "No feedback added yet."}
          </p>
        </div>
      </div>
    </div>
  );
};

export default InterviewDetails;
