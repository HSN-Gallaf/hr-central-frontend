import {
  getOneEmployee,
  updateOneEmployee,
} from "../../services/employeeService";
import { Link, useNavigate, useParams } from "react-router";
import { getAllDepartments } from "../../services/departmentService";
import { useEffect, useState } from "react";
import { getAllPositions } from "../../services/positionService";
import "./employees.css";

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

      const emp = employeeResponse.employee;

      setFormData({
        ...emp,
        department: emp.department?._id || emp.department || "",
        position: emp.position?._id || emp.position || "",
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
      await updateOneEmployee(employeeId, formData);
      navigate(`/employees/${employeeId}`);
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  useEffect(() => {
    loadData();
  }, [employeeId]);

  return (
    <div className="container page">
      <div className="employee-page-header employee-details-header">
        <div>
          <h1>Update Employee</h1>
          <p>Update employee profile, employment, and access details.</p>
        </div>

        <div className="employee-details-actions">
          <Link to={`/employees/${employeeId}`} className="btn btn-secondary">
            Back to Details
          </Link>
        </div>
      </div>

      <div className="card employee-form-card">
        <form className="form employee-form" onSubmit={handleSubmit}>
          {error && <p className="error">{error}</p>}

          {/* Personal Information */}
          <div className="employee-form-section">
            <div className="employee-section-header">
              <h2>Personal Information</h2>
              <p>Update the employee&apos;s personal details.</p>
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
                Set the employee&apos;s department, position, and employment
                details.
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
          <div className="employee-form-section employee-details-last-section">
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
            <button type="submit" className="btn btn-primary">
              Edit Employee
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateEmployee;
