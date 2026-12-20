import { useEffect, useState } from "react";
import {
  getAllManagers,
  getOneDepartement,
  updateOneDepartment,
} from "../../services/departmentService";
import { Link, useNavigate, useParams } from "react-router";
import "./departments.css";

const UpdateDepartment = () => {
  const navigate = useNavigate();
  const { departmentId } = useParams();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    status: "active",
    manager: "",
  });

  const [managers, setManagers] = useState([]);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const loadData = async () => {
    try {
      const managersResponse = await getAllManagers();
      const department = await getOneDepartement(departmentId);

      setManagers(managersResponse);

      const manager = department.manager?._id || department.manager || "";
      setFormData({ ...department, manager });
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  const handleSubmit = async (event) => {
    try {
      event.preventDefault();
      const manager = formData.manager ? formData.manager : null;
      await updateOneDepartment(departmentId, {
        ...formData,
        manager,
      });

      navigate("/departments");
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  useEffect(() => {
    loadData();
  }, [departmentId]);

  return (
    <div className="container page">
      <div className="department-page-header">
        <div>
          <h1>Edit Department</h1>
          <p>Update department information, status, or assigned manager.</p>
        </div>

        <div className="department-header-actions">
          <Link to="/departments" className="btn btn-secondary">
            Back to List
          </Link>
        </div>
      </div>

      <div className="card department-form-card">
        <form className="form department-form" onSubmit={handleSubmit}>
          {error && <p className="error">{error}</p>}

          <div className="department-form-section">
            <div className="department-section-header">
              <h2>Department Details</h2>
              <p>Modify the department details below.</p>
            </div>

            <div className="form-row">
              <div className="field">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  value={formData.name}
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
                <label htmlFor="description">Description</label>
                <input
                  type="text"
                  name="description"
                  id="description"
                  value={formData.description}
                  onChange={handleChange}
                />
              </div>

              <div className="field">
                <label htmlFor="manager">Manager</label>
                <select
                  name="manager"
                  id="manager"
                  value={formData.manager}
                  onChange={handleChange}
                >
                  <option value="">Select manager</option>
                  {managers.length > 0
                    ? managers.map((manager) => (
                        <option key={manager._id} value={manager._id}>
                          {manager.firstName} {manager.lastName}
                        </option>
                      ))
                    : null}
                </select>
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              Edit Department
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateDepartment;
