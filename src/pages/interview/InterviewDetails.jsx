import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import {
  deleteOneInterview,
  getOneInterview,
} from "../../services/interviewService";

const InterviewDetails = () => {
  const { interviewId } = useParams();
  const navigate = useNavigate();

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
    <div>
      <div>
        <div>
          <h1>Interview Details</h1>
          <p>
            {interview.candidate?.firstName} {interview.candidate?.lastName}
            {interview.jobVacancy?.title
              ? ` · ${interview.jobVacancy.title}`
              : ""}
          </p>
        </div>

        <div>
          <Link to="/interviews">Back to List</Link>
          <Link to={`/interviews/${interview._id}/edit`}>Edit Interview</Link>
          <button type="button" onClick={handleDelete}>
            Delete Interview
          </button>
        </div>
      </div>

      {error && <p>{error}</p>}

      <div>
        <div>
          <h2>Overview</h2>

          <div>
            <div>
              <span>Candidate</span>
              <strong>
                {interview.candidate?.firstName} {interview.candidate?.lastName}
              </strong>
            </div>
            <div>
              <span>Job Vacancy</span>
              <strong>{interview.jobVacancy?.title}</strong>
            </div>
            <div>
              <span>Interviewer</span>
              <strong>
                {interview.interviewer?.username ||
                  interview.interviewer?.email ||
                  interview.interviewer?._id}
              </strong>
            </div>
            <div>
              <span>Date & Time</span>
              <strong>
                {interview.date
                  ? new Date(interview.date).toLocaleString()
                  : ""}
              </strong>
            </div>
            <div>
              <span>Interview Type</span>
              <strong>{interview.interviewType}</strong>
            </div>
            <div>
              <span>Location / Link</span>
              <strong>{interview.location}</strong>
            </div>
            <div>
              <span>Status</span>
              <strong>{interview.status}</strong>
            </div>
          </div>
        </div>

        <div>
          <h2>Feedback</h2>
          <p>{interview.feedback || "No feedback added yet."}</p>
        </div>
      </div>
    </div>
  );
};

export default InterviewDetails;
