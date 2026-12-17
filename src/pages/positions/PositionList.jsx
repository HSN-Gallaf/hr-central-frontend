import React, { useEffect, useState } from "react";
import { getAllPositions } from "../../services/positionService";
import { Link } from "react-router";

const PositionList = () => {
  const [positions, setPositions] = useState([]);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      const response = await getAllPositions();

      setPositions(response);
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>
      <h1>Position List </h1>
      {error}

      {positions.length > 0
        ? positions.map((position) => (
            <div key={position._id}>
              <p>Title:{position.title}</p>
              <p>Description:{position.description}</p>
              <p>Status:{position.status}</p>
              <p>Description:{position.description}</p>
              <p>Department:{position.department.name}</p>
              <Link to={`/positions/${position._id}`}>Edit Position</Link>
            </div>
          ))
        : null}
    </div>
  );
};

export default PositionList;
