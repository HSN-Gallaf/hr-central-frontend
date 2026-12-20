import { useEffect, useState } from "react";
import { getAllPositions } from "../../services/positionService";
import { Link } from "react-router";
import "./positions.css";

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
    <div className="container page">
      <div className="position-page-header">
        <div>
          <h1>Position List</h1>
          <p>
            View and manage roles across your organization&apos;s departments.
          </p>
        </div>

        <div className="position-header-actions">
          <Link to="/positions/create" className="btn btn-primary">
            + Create Position
          </Link>
        </div>
      </div>

      {error && <p className="position-list-error">{error}</p>}

      {positions.length > 0 ? (
        <div className="position-grid">
          {positions.map((position) => (
            <div key={position._id} className="position-card">
              <div className="position-card-header">
                <h2>{position.title}</h2>
                <span
                  className={`position-status-badge ${
                    position.status === "active" ? "is-active" : "is-inactive"
                  }`}
                >
                  {position.status}
                </span>
              </div>

              <div className="position-card-details">
                <p>
                  <span>Department</span>
                  <strong>{position.department?.name || "—"}</strong>
                </p>
                <p>
                  <span>Description</span>
                  <strong>{position.description || "—"}</strong>
                </p>
              </div>

              <div className="position-card-footer">
                <Link
                  to={`/positions/${position._id}`}
                  className="position-edit-link"
                >
                  Edit Position
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="position-empty-state">
          <p>No positions found.</p>
        </div>
      )}
    </div>
  );
};

export default PositionList;
