import { Link, useNavigate, useParams } from "react-router";
import { getAllDepartments } from "../../services/departmentService";
import { useEffect, useState } from "react";
import {
  getOnePosition,
  updateOnePosition,
} from "../../services/positionService";
import "./positions.css";

const UpdatePosition = () => {
  const navigate = useNavigate();
  const { positionId } = useParams();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "active",
    department: "",
  });

  const [departments, setDepartments] = useState([]);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const loadData = async () => {
    try {
      const departmentsResponse = await getAllDepartments();
      const position = await getOnePosition(positionId);

      setDepartments(departmentsResponse);
      setFormData({
        ...position,
        department: position.department?._id || position.department || "",
      });
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  const handleSubmit = async (event) => {
    try {
      event.preventDefault();
      await updateOnePosition(positionId, formData);
      navigate("/positions");
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  useEffect(() => {
    loadData();
  }, [positionId]);

  return (
    <div className="container page">
      <div className="position-page-header">
        <div>
          <h1>Update Position</h1>
          <p>Modify the position title, department, status, or description.</p>
        </div>

        <div className="position-header-actions">
          <Link to="/positions" className="btn btn-secondary">
            Back to List
          </Link>
        </div>
      </div>

      <div className="card position-form-card">
        <form className="form position-form" onSubmit={handleSubmit}>
          {error && <p className="error">{error}</p>}

          <div className="position-form-section">
            <div className="position-section-header">
              <h2>Position Details</h2>
              <p>Update the fields below and save your changes.</p>
            </div>

            <div className="form-row">
              <div className="field">
                <label htmlFor="title">Title</label>
                <input
                  type="text"
                  name="title"
                  id="title"
                  value={formData.title}
                  onChange={handleChange}
                />
              </div>

              <div className="field">
                <label htmlFor="status">Status</label>
                <select
                  name="status"
                  id="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="field">
                <label htmlFor="department">Department</label>
                <select
                  name="department"
                  id="department"
                  value={formData.department}
                  onChange={handleChange}
                >
                  <option value="">Select department</option>
                  {departments.length > 0
                    ? departments.map((department) => (
                        <option key={department._id} value={department._id}>
                          {department.name}
                        </option>
                      ))
                    : null}
                </select>
              </div>

              <div className="field">
                <label htmlFor="description">Description</label>
                <input
                  type="text"
                  name="description"
                  id="description"
                  value={formData.description}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              Edit Position
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdatePosition;
