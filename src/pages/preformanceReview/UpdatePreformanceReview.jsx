import { Link, useNavigate, useParams } from "react-router";
import { useEffect, useState } from "react";
import {
  getOneReview,
  updateOneReview,
} from "../../services/preformanceReviewService";
import { getAllEmployees } from "../../services/employeeService";
import "./performanceReviews.css";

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

      await updateOneReview(reviewId, {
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
  }, [reviewId]);

  return (
    <div className="container page">
      <div className="review-page-header">
        <div>
          <h1>Update Performance Review</h1>
          <p>
            Modify the review dates, rating, strengths, weaknesses, or notes.
          </p>
        </div>

        <div className="review-header-actions">
          <Link
            to={`/preformance-reviews/${reviewId}`}
            className="btn btn-secondary"
          >
            Back to Details
          </Link>
        </div>
      </div>

      <div className="card review-form-card">
        <form className="form review-form" onSubmit={handleSubmit}>
          {error && <p className="error">{error}</p>}

          <div className="review-form-section">
            <div className="review-section-header">
              <h2>Review Period &amp; Rating</h2>
              <p>Update the employee, review dates, and rating.</p>
            </div>

            <div className="form-row">
              <div className="field">
                <label htmlFor="employee">Employee</label>
                <select
                  name="employee"
                  id="employee"
                  value={formData.employee}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select employee</option>
                  {employees.map((employee) => (
                    <option key={employee._id} value={employee._id}>
                      {employee.firstName} {employee.lastName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="rating">Rating</label>
                <select
                  name="rating"
                  id="rating"
                  value={formData.rating}
                  onChange={handleChange}
                >
                  <option value="">Select rating</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="field">
                <label htmlFor="reviewFrom">Review From</label>
                <input
                  type="date"
                  name="reviewFrom"
                  id="reviewFrom"
                  value={formData.reviewFrom}
                  onChange={handleChange}
                />
              </div>

              <div className="field">
                <label htmlFor="reviewEnd">Review End</label>
                <input
                  type="date"
                  name="reviewEnd"
                  id="reviewEnd"
                  value={formData.reviewEnd}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <div className="review-form-section">
            <div className="review-section-header">
              <h2>Feedback &amp; Notes</h2>
              <p>Separate multiple strengths or weaknesses with commas.</p>
            </div>

            <div className="form-row">
              <div className="field">
                <label htmlFor="strengths">
                  Strengths (separated by commas)
                </label>
                <input
                  type="text"
                  name="strengths"
                  id="strengths"
                  value={formData.strengths}
                  onChange={handleChange}
                />
              </div>

              <div className="field">
                <label htmlFor="weaknesses">
                  Weaknesses (separated by commas)
                </label>
                <input
                  type="text"
                  name="weaknesses"
                  id="weaknesses"
                  value={formData.weaknesses}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="comments">Comments</label>
              <input
                type="text"
                name="comments"
                id="comments"
                value={formData.comments}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              Edit Performance Review
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdatePreformanceReview;
