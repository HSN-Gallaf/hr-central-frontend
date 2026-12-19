import React, { useEffect, useState } from "react";
import { getAllRequests } from "../../services/requestService";
import { Link } from "react-router";

const RequestList = () => {
  const [requests, setRequests] = useState([]);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      const response = await getAllRequests();

      setRequests(response);
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>
      <h1>Request List</h1>
      {error}

      {requests.length > 0
        ? requests.map((request) => (
            <div key={request._id}>
              <p>Request Type: {request.requestType}</p>
              <p>Description: {request.description}</p>
              <p>Status: {request.status}</p>
              <p>Employee: {request.employee?.firstName}</p>
              <p>Reviewer: {request.reviewer?.username}</p>
              <p>Review Comment: {request.reviewComment}</p>

              <Link to={`/requests/${request._id}/review`}>Add Review</Link>
            </div>
          ))
        : null}
    </div>
  );
};

export default RequestList;
