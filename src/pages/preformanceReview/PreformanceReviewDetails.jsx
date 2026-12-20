import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import { getOneReview } from "../../services/preformanceReviewService";
import "./performanceReviews.css";

const PreformanceReviewDetails = () => {
  const { reviewId } = useParams();

  const [review, setReview] = useState({});
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      const response = await getOneReview(reviewId);

      setReview(response);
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
          <h1>Performance Review Details</h1>
          <p>
            {review.employee?.firstName || review.employee?.lastName
              ? `${review.employee?.firstName || ""} ${review.employee?.lastName || ""}`.trim()
              : "Review summary"}
          </p>
        </div>

        <div className="review-header-actions">
          <Link to="/preformance-reviews" className="btn btn-secondary">
            Back to List
          </Link>
          <Link
            to={`/preformance-reviews/${review._id}/edit`}
            className="btn btn-primary"
          >
            Edit Review
          </Link>
        </div>
      </div>

      {error && <p className="review-list-error">{error}</p>}

      <div className="review-details-card">
        <div className="review-form-section">
          <div className="review-section-header">
            <h2>Overview</h2>
            <p>Review participants, rating, and evaluation window.</p>
          </div>

          <div className="review-details-grid">
            <div className="review-detail-item">
              <span>Employee</span>
              <strong>
                {review.employee?.firstName} {review.employee?.lastName}
              </strong>
            </div>

            <div className="review-detail-item">
              <span>Reviewer</span>
              <strong>{review.reviewer?.username || "—"}</strong>
            </div>

            <div className="review-detail-item">
              <span>Review From</span>
              <strong>{review.reviewFrom || "—"}</strong>
            </div>

            <div className="review-detail-item">
              <span>Review End</span>
              <strong>{review.reviewEnd || "—"}</strong>
            </div>

            <div className="review-detail-item">
              <span>Rating</span>
              <strong>
                {review.rating ? (
                  <span className="review-rating-badge">
                    {review.rating} / 5
                  </span>
                ) : (
                  "—"
                )}
              </strong>
            </div>

            <div className="review-detail-item">
              <span>Comments</span>
              <strong>{review.comments || "—"}</strong>
            </div>
          </div>
        </div>

        <div className="review-form-section">
          <div className="review-section-header">
            <h2>Strengths</h2>
            <p>Key areas where the employee excelled.</p>
          </div>

          <div className="review-tags">
            {review.strengths?.length > 0 ? (
              review.strengths.map((strength, index) => (
                <span key={index} className="review-tag">
                  {strength}
                </span>
              ))
            ) : (
              <span className="review-tag">—</span>
            )}
          </div>
        </div>

        <div className="review-form-section">
          <div className="review-section-header">
            <h2>Weaknesses</h2>
            <p>Opportunities for coaching and growth.</p>
          </div>

          <div className="review-tags">
            {review.weaknesses?.length > 0 ? (
              review.weaknesses.map((weakness, index) => (
                <span key={index} className="review-tag">
                  {weakness}
                </span>
              ))
            ) : (
              <span className="review-tag">—</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreformanceReviewDetails;
