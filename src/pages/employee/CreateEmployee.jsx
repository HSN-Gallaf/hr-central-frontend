import { useNavigate } from "react-router";

import { useEffect, useState } from "react";

import "./employees.css";
import { getAllDepartments } from "../../services/departmentService";
import { getAllPositions } from "../../services/positionService";
import { createOneEmployee } from "../../services/employeeService";
import { showToast } from "../../components/showToast";

const CreateEmployee = () => {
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
    role: "employee",
  });
  const [departments, setDepartments] = useState([]);
  const [positions, setPositions] = useState([]);
  const [error, setError] = useState("");

  const notifyCreate = () =>
    showToast("Project Created Successfully", "#16a34a");

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const loadData = async () => {
    try {
      const departmentsResponse = await getAllDepartments();
      const positionsResponse = await getAllPositions();

      setDepartments(departmentsResponse);
      setPositions(positionsResponse);
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  const handleSubmit = async (event) => {
    try {
      event.preventDefault();
      const response = await createOneEmployee(formData);
      notifyCreate();
      navigate("/employees");
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <main className="container page">
      <div className="employee-page-header">
        <div>
          <h1>Create Employee</h1>
          <p>Add a new employee to your organization.</p>
        </div>
      </div>

      <div className="card employee-form-card">
        <form className="form employee-form" onSubmit={handleSubmit}>
          <p className="error">{error}</p>

          {/* Personal Information */}
          <div className="employee-form-section">
            <div className="employee-section-header">
              <h2>Personal Information</h2>
              <p>Enter the employee's personal details.</p>
            </div>

            <div className="form-row">
              <div className="field">
                <label htmlFor="firstName">First Name</label>
                <input
                  type="text"
                  name="firstName"
                  id="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                />
              </div>

              <div className="field">
                <label htmlFor="lastName">Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  id="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="field">
                <label htmlFor="username">Username / Email</label>
                <input
                  type="text"
                  name="username"
                  id="username"
                  value={formData.username}
                  onChange={handleChange}
                />
              </div>

              <div className="field">
                <label htmlFor="phone">Phone</label>
                <input
                  type="text"
                  name="phone"
                  id="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="city">City</label>
              <input
                type="text"
                name="city"
                id="city"
                value={formData.city}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Employment Information */}
          <div className="employee-form-section">
            <div className="employee-section-header">
              <h2>Employment Information</h2>
              <p>
                Set the employee's department, position, and employment details.
              </p>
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
                <label htmlFor="position">Position</label>
                <select
                  name="position"
                  id="position"
                  value={formData.position}
                  onChange={handleChange}
                >
                  <option value="">Select position</option>
                  {positions.length > 0
                    ? positions.map((position) => (
                        <option key={position._id} value={position._id}>
                          {position.title}
                        </option>
                      ))
                    : null}
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="field">
                <label htmlFor="employmentStatus">Employment Status</label>
                <select
                  name="employmentStatus"
                  id="employmentStatus"
                  value={formData.employmentStatus}
                  onChange={handleChange}
                >
                  <option value="">Select status</option>
                  <option value="active">Active</option>
                  <option value="suspended">Suspended</option>
                  <option value="probation">Probation</option>
                  <option value="notice period">Notice Period</option>
                  <option value="resigned">Resigned</option>
                  <option value="retired">Retired</option>
                </select>
              </div>

              <div className="field">
                <label htmlFor="employmentType">Employment Type</label>
                <select
                  name="employmentType"
                  id="employmentType"
                  value={formData.employmentType}
                  onChange={handleChange}
                >
                  <option value="">Select employment type</option>
                  <option value="full-time">Full-time</option>
                  <option value="part-time">Part-time</option>
                  <option value="training">Training</option>
                  <option value="contract">Contract</option>
                </select>
              </div>
            </div>

            <div className="field">
              <label htmlFor="salary">Salary</label>
              <input
                type="number"
                name="salary"
                id="salary"
                value={formData.salary}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Account Information */}
          <div className="employee-form-section">
            <div className="employee-section-header">
              <h2>Account Information</h2>
              <p>Assign an application role to this employee.</p>
            </div>

            <div className="field">
              <label htmlFor="role">Role</label>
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
            </div>
          </div>

          <div className="form-actions">
            <button className="btn btn-primary">Create Employee</button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default CreateEmployee;
