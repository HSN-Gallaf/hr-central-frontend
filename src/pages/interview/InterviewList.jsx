import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getAllInterviews } from "../../services/interviewService";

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
    <div>
      <div>
        <div>
          <h1>Interviews</h1>
          <p>View and manage scheduled candidate interviews.</p>
        </div>

        <Link to="/interviews/create">+ Create Interview</Link>
      </div>

      {error && <p>{error}</p>}

      {interviews.length > 0 ? (
        <div>
          {interviews.map((interview) => (
            <div key={interview._id}>
              <div>
                <h2>
                  {interview.candidate?.firstName}{" "}
                  {interview.candidate?.lastName}
                </h2>
                <span>{interview.status}</span>
              </div>

              <div>
                <p>
                  <span>Job Vacancy: </span>
                  <strong>{interview.jobVacancy?.title}</strong>
                </p>
                <p>
                  <span>Interviewer: </span>
                  <strong>
                    {interview.interviewer?.username ||
                      interview.interviewer?.email ||
                      interview.interviewer?._id}
                  </strong>
                </p>
                <p>
                  <span>Date: </span>
                  <strong>
                    {interview.date
                      ? new Date(interview.date).toLocaleString()
                      : ""}
                  </strong>
                </p>
                <p>
                  <span>Type: </span>
                  <strong>{interview.interviewType}</strong>
                </p>
              </div>

              <div>
                <Link to={`/interviews/${interview._id}`}>
                  See Interview Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div>
          <p>No interviews found.</p>
        </div>
      )}
    </div>
  );
};

export default InterviewList;
