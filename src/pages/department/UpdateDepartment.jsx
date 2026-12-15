import { useEffect, useState } from "react";
import {
  getAllManagers,
  getOneDepartement,
  updateOneDepartment,
} from "../../services/departmentService";
import { useNavigate, useParams } from "react-router";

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
      const managers = await getAllManagers();
      const department = await getOneDepartement(departmentId);

      setManagers(managers);

      const manager = department.manager ? department.manager : "";
      setFormData({ ...department, manager });
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  const handleSubmit = async (event) => {
    try {
      event.preventDefault();
      const manager = formData.manager ? formData.manager : null;
      const respones = await updateOneDepartment(departmentId, {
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
  }, []);
  return (
    <div>
      <h1>Edit Department</h1>
      {error}
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name:</label>
        <input
          type="text"
          name="name"
          id="name"
          value={formData.name}
          onChange={handleChange}
        />

        <label htmlFor="description">Description</label>
        <input
          type="text"
          name="description"
          id="description"
          value={formData.description}
          onChange={handleChange}
        />

        <label htmlFor="manager">Manager</label>
        <select
          name="manager"
          id="manager"
          value={formData.manager}
          onChange={handleChange}
        >
          <option value="">------------</option>
          {managers.length > 0
            ? managers.map((manager) => (
                <option key={manager._id} value={manager._id}>
                  {manager.firstName} {manager.lastName}
                </option>
              ))
            : null}
        </select>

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

        <button>Edit Department</button>
      </form>
    </div>
  );
};

export default UpdateDepartment;
