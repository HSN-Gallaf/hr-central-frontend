import { useEffect, useState } from "react";
import {
  createOneDepartement,
  getAllManagers,
} from "../../services/departmentService";
import { useNavigate } from "react-router";
const CreateDepartment = () => {
  const navigate = useNavigate();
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
      const response = await getAllManagers();

      setManagers(response);
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };
  const handleSubmit = async (event) => {
    try {
      event.preventDefault();
      const respones = await createOneDepartement(formData);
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
      <h1>Create Department</h1>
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

        <button>Create Department</button>
      </form>
    </div>
  );
};

export default CreateDepartment;
