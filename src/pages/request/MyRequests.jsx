import React, { useEffect, useState } from "react";
import { getMyRequests } from "../../services/requestService";
import { Link } from "react-router";

const MyRequests = () => {
  const [requests, setRequests] = useState([]);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      const response = await getMyRequests();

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
      <h1>My Requests</h1>
      {error}

      {requests.length > 0
        ? requests.map((request) => (
            <div key={request._id}>
              <p>Request Type: {request.requestType}</p>
              <p>Description: {request.description}</p>
              <p>Status: {request.status}</p>
              <p>Reviewer: {request.reviewer?.username}</p>
              <p>Review Comment: {request.reviewComment}</p>

              <Link to={`/requests/${request._id}/edit`}>Edit Request</Link>
            </div>
          ))
        : null}
    </div>
  );
};

export default MyRequests;
