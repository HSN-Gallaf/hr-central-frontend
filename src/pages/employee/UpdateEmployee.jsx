import {
  getOneEmployee,
  updateOneEmployee,
} from "../../services/employeeService";
import { useNavigate, useParams } from "react-router";
import { getAllDepartments } from "../../services/departmentService";
import { useEffect, useState } from "react";
import { getAllPositions } from "../../services/positionService";

const UpdateEmployee = () => {
  const { employeeId } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    username: "",
    phone: "",
    city: "",
    employmentStatus: "",
    salary: 0,
    employmentType: "",
    department: "",
    position: "",
    role: "",
  });
  const [departments, setDepartments] = useState([]);
  const [positions, setPositions] = useState([]);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };
  const loadData = async () => {
    try {
      const employeeResponse = await getOneEmployee(employeeId);
      const departmentsResponse = await getAllDepartments();
      const positionsResponse = await getAllPositions();

      setFormData({
        ...employeeResponse.employee,
        username: employeeResponse.user.username,
        role: employeeResponse.user.role,
      });
      setDepartments(departmentsResponse);
      setPositions(positionsResponse);
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  const handleSubmit = async (event) => {
    try {
      event.preventDefault();
      const response = await updateOneEmployee(employeeId, formData);
      navigate(`/employees/${employeeId}`);
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>
      <h1>Update Employee</h1>
      <div>
        <h1>Create Employee</h1>
        {error}
        <form onSubmit={handleSubmit}>
          <label htmlFor="firstName">First Name</label>
          <input
            type="text"
            name="firstName"
            id="firstName"
            value={formData.firstName}
            onChange={handleChange}
          />

          <label htmlFor="lastName">Last Name</label>
          <input
            type="text"
            name="lastName"
            id="lastName"
            value={formData.lastName}
            onChange={handleChange}
          />

          <label htmlFor="username">Username</label>
          <input
            type="text"
            name="username"
            id="username"
            value={formData.username}
            onChange={handleChange}
          />

          <label htmlFor="phone">Phone</label>
          <input
            type="text"
            name="phone"
            id="phone"
            value={formData.phone}
            onChange={handleChange}
          />

          <label htmlFor="city">City</label>
          <input
            type="text"
            name="city"
            id="city"
            value={formData.city}
            onChange={handleChange}
          />

          <label htmlFor="employmentStatus">Employment Status</label>
          <select
            name="employmentStatus"
            id="employmentStatus"
            value={formData.employmentStatus}
            onChange={handleChange}
          >
            <option value="">------------</option>
            <option value="active">Active</option>
            <option value="suspended">Suspended</option>
            <option value="probation">Probation</option>
            <option value="notice period">Notice Period</option>
            <option value="resigned">Resigned</option>
            <option value="retired">Retired</option>
          </select>

          <label htmlFor="salary">Salary</label>
          <input
            type="text"
            name="salary"
            id="salary"
            value={formData.salary}
            onChange={handleChange}
          />

          <label htmlFor="employmentType">Employment Type</label>
          <select
            name="employmentType"
            id="employmentType"
            value={formData.employmentType}
            onChange={handleChange}
          >
            <option value="">------------</option>
            <option value="full-time">Full-time</option>
            <option value="part-time">Part-time</option>
            <option value="training">Training</option>
            <option value="contract">Contract</option>
          </select>

          <label htmlFor="department">Department</label>
          <select
            name="department"
            id="department"
            value={formData.department._id}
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

          <label htmlFor="position">Position</label>
          <select
            name="position"
            id="position"
            value={formData.position._id}
            onChange={handleChange}
          >
            <option value="">------------</option>
            {positions.length > 0
              ? positions.map((position) => (
                  <option key={position._id} value={position._id}>
                    {position.title}
                  </option>
                ))
              : null}
          </select>

          <label htmlFor="position">Role</label>
          <select
            name="role"
            id="role"
            value={formData.role}
            onChange={handleChange}
          >
            <option value="employee">Employee</option>
            <option value="hr">HR</option>
            <option value="manager">Manager</option>
          </select>

          <button>Edit Employee</button>
        </form>
      </div>
    </div>
  );
};

export default UpdateEmployee;
