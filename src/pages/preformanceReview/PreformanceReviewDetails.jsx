import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import { getOneReview } from "../../services/preformanceReviewService";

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
  }, []);

  return (
    <div>
      <h1>Performance Review Details</h1>
      {error}

      <p>
        Employee: {review.employee?.firstName} {review.employee?.lastName}
      </p>
      <p>Reviewer: {review.reviewer?.username}</p>
      <p>Review From: {review.reviewFrom}</p>
      <p>Review End: {review.reviewEnd}</p>
      <p>Rating: {review.rating}</p>

      <p>Strengths:</p>
      {review.strengths?.map((strength, index) => (
        <p key={index}>{strength}</p>
      ))}

      <p>Weaknesses:</p>
      {review.weaknesses?.map((weakness, index) => (
        <p key={index}>{weakness}</p>
      ))}

      <p>Comments: {review.comments}</p>

      <Link to={`/preformance-reviews/${review._id}/edit`}>Edit Review</Link>
    </div>
  );
};

export default PreformanceReviewDetails;
