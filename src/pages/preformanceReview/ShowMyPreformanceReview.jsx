import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import { getMyReviews } from "../../services/preformanceReviewService";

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
    <div>
      <h1>My Performance Reviews</h1>
      {error}

      {reviews.length > 0
        ? reviews.map((review) => (
            <div key={review._id}>
              <p>Rating: {review.rating}</p>
              <p>Review From: {review.reviewFrom}</p>
              <p>Review End: {review.reviewEnd}</p>

              <Link to={`/preformance-reviews/${review._id}`}>
                View Details
              </Link>
            </div>
          ))
        : null}
    </div>
  );
};

export default ShowMyPreformanceReview;
