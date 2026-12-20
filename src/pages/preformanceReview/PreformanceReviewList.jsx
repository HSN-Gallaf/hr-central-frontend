import { useEffect, useState } from "react";
import { Link } from "react-router";
import {
  deleteOneReview,
  getAllReviews,
} from "../../services/preformanceReviewService";
import "./performanceReviews.css";

const PreformanceReviewList = () => {
  const [reviews, setReviews] = useState([]);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      const response = await getAllReviews();

      setReviews(response);
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  const handleDelete = async (reviewId) => {
    try {
      await deleteOneReview(reviewId);

      loadData();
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
          <h1>Performance Review List</h1>
          <p>Browse and manage employee performance evaluations.</p>
        </div>

        <div className="review-header-actions">
          <Link to="/preformance-reviews/create" className="btn btn-primary">
            + Create Review
          </Link>
        </div>
      </div>

      {error && <p className="review-list-error">{error}</p>}

      {reviews.length > 0 ? (
        <div className="review-grid">
          {reviews.map((review) => (
            <div key={review._id} className="review-card">
              <div className="review-card-header">
                <h2>
                  {review.employee?.firstName} {review.employee?.lastName}
                </h2>
                <span className="review-rating-badge">
                  Rating: {review.rating}
                </span>
              </div>

              <div className="review-card-details">
                <p>
                  <span>Review From</span>
                  <strong>{review.reviewFrom || "—"}</strong>
                </p>
                <p>
                  <span>Review End</span>
                  <strong>{review.reviewEnd || "—"}</strong>
                </p>
              </div>

              <div className="review-card-footer">
                <Link
                  to={`/preformance-reviews/${review._id}`}
                  className="review-action-link"
                >
                  View Details
                </Link>

                <button
                  type="button"
                  onClick={() => handleDelete(review._id)}
                  className="review-delete-btn"
                >
                  Delete Review
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="review-empty-state">
          <p>No performance reviews found.</p>
        </div>
      )}
    </div>
  );
};

export default PreformanceReviewList;
