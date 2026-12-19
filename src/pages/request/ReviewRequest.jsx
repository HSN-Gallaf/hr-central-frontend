import { useEffect, useState } from "react";
import { getOneRequest, reviewRequest } from "../../services/requestService";
import { useNavigate, useParams } from "react-router";

const ReviewRequest = () => {
  const navigate = useNavigate();
  const { requestId } = useParams();

  const [formData, setFormData] = useState({
    status: "",
    reviewComment: "",
  });

  const [error, setError] = useState("");

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const loadData = async () => {
    try {
      const request = await getOneRequest(requestId);

      setFormData({
        status: request.status,
        reviewComment: request.reviewComment || "",
      });
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  const handleSubmit = async (event) => {
    try {
      event.preventDefault();
      const response = await reviewRequest(requestId, formData);
      navigate("/requests");
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>
      <h1>Review Request</h1>
      {error}

      <form onSubmit={handleSubmit}>
        <label htmlFor="status">Status:</label>
        <select
          name="status"
          id="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>

        <label htmlFor="reviewComment">Review Comment:</label>
        <input
          type="text"
          name="reviewComment"
          id="reviewComment"
          value={formData.reviewComment}
          onChange={handleChange}
        />

        <button>Submit Review</button>
      </form>
    </div>
  );
};

export default ReviewRequest;
