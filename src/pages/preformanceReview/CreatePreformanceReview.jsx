import { Link, useNavigate } from "react-router";
import { useEffect, useState } from "react";
import { getAllEmployees } from "../../services/employeeService";
import { createOneReview } from "../../services/preformanceReviewService";
import "./performanceReviews.css";

const CreatePreformanceReview = () => {
  const navigate = useNavigate();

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
      const response = await getAllEmployees();

      setEmployees(response);
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  const handleSubmit = async (event) => {
    try {
      event.preventDefault();

      await createOneReview({
        ...formData,
        strengths: formData.strengths.split(",").map((item) => item.trim()),
        weaknesses: formData.weaknesses.split(",").map((item) => item.trim()),
      });

      navigate("/preformance-reviews");
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="container page">
      <div className="review-page-header">
        <div>
          <h1>Create Performance Review</h1>
          <p>
            Evaluate an employee&apos;s period performance, strengths, and
            goals.
          </p>
        </div>

        <div className="review-header-actions">
          <Link to="/preformance-reviews" className="btn btn-secondary">
            Back to List
          </Link>
        </div>
      </div>

      <div className="card review-form-card">
        <form className="form review-form" onSubmit={handleSubmit}>
          {error && <p className="error">{error}</p>}

          <div className="review-form-section">
            <div className="review-section-header">
              <h2>Review Period &amp; Rating</h2>
              <p>Select the employee, review dates, and overall rating.</p>
            </div>

            <div className="form-row">
              <div className="field">
                <label htmlFor="employee">Employee</label>
                <select
                  name="employee"
                  id="employee"
                  value={formData.employee}
                  onChange={handleChange}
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
              Create Performance Review
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePreformanceReview;
