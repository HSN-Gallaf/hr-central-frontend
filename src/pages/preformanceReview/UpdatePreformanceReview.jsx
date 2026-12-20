import { useNavigate, useParams } from "react-router";
import { useEffect, useState } from "react";
import {
  getOneReview,
  updateOneReview,
} from "../../services/preformanceReviewService";
import { getAllEmployees } from "../../services/employeeService";

const UpdatePreformanceReview = () => {
  const navigate = useNavigate();
  const { reviewId } = useParams();

  const [employees, setEmployees] = useState([]);

  const [formData, setFormData] = useState({
    employee: "",
    reviewFrom: "",
    reviewEnd: "",
    rating: "",
    strengths: "",
    weaknesses: "",
    comments: "",
  });

  const [error, setError] = useState("");

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const loadData = async () => {
    try {
      const response = await getOneReview(reviewId);

      const allEmployees = await getAllEmployees();

      setEmployees(allEmployees);

      setFormData({
        employee: response.employee?._id || "",
        reviewFrom: response.reviewFrom?.split("T")[0] || "",
        reviewEnd: response.reviewEnd?.split("T")[0] || "",
        rating: response.rating,
        strengths: response.strengths?.join(", ") || "",
        weaknesses: response.weaknesses?.join(", ") || "",
        comments: response.comments || "",
      });
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  const handleSubmit = async (event) => {
    try {
      event.preventDefault();

      const response = await updateOneReview(reviewId, {
        ...formData,
        strengths: formData.strengths.split(",").map((item) => item.trim()),
        weaknesses: formData.weaknesses.split(",").map((item) => item.trim()),
      });

      navigate(`/preformance-reviews/${reviewId}`);
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>
      <h1>Update Performance Review</h1>
      {error}

      <form onSubmit={handleSubmit}>
        <label htmlFor="employee">Employee:</label>
        <select
          name="employee"
          id="employee"
          value={formData.employee}
          onChange={handleChange}
          required
        >
          <option value="">------------</option>
          {employees.map((employee) => (
            <option key={employee._id} value={employee._id}>
              {employee.firstName} {employee.lastName}
            </option>
          ))}
        </select>

        <label htmlFor="reviewFrom">Review From:</label>
        <input
          type="date"
          name="reviewFrom"
          id="reviewFrom"
          value={formData.reviewFrom}
          onChange={handleChange}
        />

        <label htmlFor="reviewEnd">Review End:</label>
        <input
          type="date"
          name="reviewEnd"
          id="reviewEnd"
          value={formData.reviewEnd}
          onChange={handleChange}
        />

        <label htmlFor="rating">Rating:</label>
        <select
          name="rating"
          id="rating"
          value={formData.rating}
          onChange={handleChange}
        >
          <option value="">------------</option>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
        </select>

        <label htmlFor="strengths">Strengths (separated by commas):</label>
        <input
          type="text"
          name="strengths"
          id="strengths"
          value={formData.strengths}
          onChange={handleChange}
        />

        <label htmlFor="weaknesses">Weaknesses (separated by commas):</label>
        <input
          type="text"
          name="weaknesses"
          id="weaknesses"
          value={formData.weaknesses}
          onChange={handleChange}
        />

        <label htmlFor="comments">Comments:</label>
        <input
          type="text"
          name="comments"
          id="comments"
          value={formData.comments}
          onChange={handleChange}
        />

        <button>Edit Performance Review</button>
      </form>
    </div>
  );
};

export default UpdatePreformanceReview;
