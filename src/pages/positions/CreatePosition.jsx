import { useNavigate } from "react-router";
import { createOnePosition } from "../../services/positionService";
import { getAllDepartments } from "../../services/departmentService";
import { useEffect, useState } from "react";

const CreatePosition = () => {
  const navigate = useNavigate();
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
      const response = await getAllDepartments();

      setDepartments(response);
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  const handleSubmit = async (event) => {
    try {
      event.preventDefault();
      const respones = await createOnePosition(formData);
      navigate("/positions");
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>
      <h1>Create Position</h1>
      {error}
      <form onSubmit={handleSubmit}>
        <label htmlFor="title">Title:</label>
        <input
          type="text"
          name="title"
          id="title"
          value={formData.title}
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

        <label htmlFor="department">Department</label>
        <select
          name="department"
          id="department"
          value={formData.department}
          onChange={handleChange}
        >
          <option value="">------------</option>
          {departments.length > 0
            ? departments.map((department) => (
                <option key={department._id} value={department._id}>
                  {department.name}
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

        <button>Create Position</button>
      </form>
    </div>
  );
};

export default CreatePosition;
