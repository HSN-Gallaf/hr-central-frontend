import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getAllDepartments } from "../../services/departmentService";
import "./departments.css";

const DepartmentList = () => {
  const [departments, setDepartments] = useState([]);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      const response = await getAllDepartments();

      setDepartments(response);
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="container page">
      <div className="department-page-header">
        <div>
          <h1>Department List</h1>
          <p>Manage organization departments, managers, and statuses.</p>
        </div>

        <div className="department-header-actions">
          <Link to="/departments/create" className="btn btn-primary">
            + Create Department
          </Link>
        </div>
      </div>

      {error && <p className="department-list-error">{error}</p>}

      {departments.length > 0 ? (
        <div className="department-grid">
          {departments.map((department) => (
            <div key={department._id} className="department-card">
              <div className="department-card-header">
                <h2>{department.name}</h2>
                <span
                  className={`department-status-badge ${
                    department.status === "active" ? "is-active" : "is-inactive"
                  }`}
                >
                  {department.status}
                </span>
              </div>

              <div className="department-card-details">
                <p>
                  <span>Description</span>
                  <strong>{department.description || "—"}</strong>
                </p>
                <p>
                  <span>Manager</span>
                  <strong>
                    {department.manager
                      ? `${department.manager.firstName} ${department.manager.lastName}`
                      : "No Manager"}
                  </strong>
                </p>
              </div>

              <div className="department-card-footer">
                <Link
                  to={`/departments/${department._id}/edit`}
                  className="department-edit-link"
                >
                  Edit Department
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="department-empty-state">
          <p>No departments found.</p>
        </div>
      )}
    </div>
  );
};

export default DepartmentList;
