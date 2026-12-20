import React, { useEffect, useState } from "react";

import { Link } from "react-router";
import {
  deleteOneReview,
  getAllReviews,
} from "../../services/preformanceReviewService";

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
    <div>
      <h1>Performance Review List</h1>
      {error}

      {reviews.length > 0
        ? reviews.map((review) => (
            <div key={review._id}>
              <p>
                Employee: {review.employee?.firstName}{" "}
                {review.employee?.lastName}
              </p>
              <p>Rating: {review.rating}</p>
              <p>Review From: {review.reviewFrom}</p>
              <p>Review End: {review.reviewEnd}</p>

              <Link to={`/preformance-reviews/${review._id}`}>
                View Details
              </Link>

              <button onClick={() => handleDelete(review._id)}>
                Delete Review
              </button>
            </div>
          ))
        : null}
    </div>
  );
};

export default PreformanceReviewList;
