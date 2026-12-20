import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getMyReviews } from "../../services/preformanceReviewService";
import "./performanceReviews.css";

const ShowMyPreformanceReview = () => {
  const [reviews, setReviews] = useState([]);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      const response = await getMyReviews();

      setReviews(response);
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
          <h1>My Performance Reviews</h1>
          <p>Review your past ratings, evaluation dates, and feedback.</p>
        </div>
      </div>

      {error && <p className="review-list-error">{error}</p>}

      {reviews.length > 0 ? (
        <div className="review-grid">
          {reviews.map((review) => (
            <div key={review._id} className="review-card">
              <div className="review-card-header">
                <h2>Performance Review</h2>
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
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="review-empty-state">
          <p>No performance reviews assigned yet.</p>
        </div>
      )}
    </div>
  );
};

export default ShowMyPreformanceReview;
