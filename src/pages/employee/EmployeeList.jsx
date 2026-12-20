import { useEffect, useState } from "react";
import {
  getAllEmployees,
  searchEmployees,
} from "../../services/employeeService";
import { Link } from "react-router";
import { getAllDepartments } from "../../services/departmentService";
import "./employees.css";

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);

  const [error, setError] = useState("");
  const [searchInput, setSearchInput] = useState({
    searchInput: "",
    department: "",
  });

  const handleChange = (event) => {
    setSearchInput({ ...searchInput, [event.target.name]: event.target.value });
  };

  const loadData = async () => {
    try {
      const EmployeesResponse = await getAllEmployees();
      const departmentsResponse = await getAllDepartments();

      setEmployees(EmployeesResponse);
      setDepartments(departmentsResponse);
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  async function handleSubmit(e) {
    try {
      e.preventDefault();
      const response = await searchEmployees(
        searchInput.searchInput,
        searchInput.department,
      );

      setEmployees(response);
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  }

  return (
    <div className="container page">
      <div className="employee-page-header employee-list-header">
        <div>
          <h1>Employee List</h1>
          <p>View and search employees in your organization.</p>
        </div>

        <Link to="/employees/create" className="btn btn-primary">
          + Create Employee
        </Link>
      </div>

      {error && <p className="employee-list-error">{error}</p>}

      <div className="employee-filter-card">
        <form className="employee-search-form" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="searchInput">Search</label>
            <input
              type="text"
              name="searchInput"
              id="searchInput"
              placeholder="Search by name or email..."
              value={searchInput.searchInput}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label htmlFor="department">Department</label>
            <select
              name="department"
              id="department"
              value={searchInput.department}
              onChange={handleChange}
            >
              <option value="">All departments</option>
              {departments.length > 0
                ? departments.map((department) => (
                    <option key={department._id} value={department._id}>
                      {department.name}
                    </option>
                  ))
                : null}
            </select>
          </div>

          <button type="submit" className="btn btn-primary">
            Search
          </button>
        </form>
      </div>

      {employees.length > 0 ? (
        <div className="employee-grid">
          {employees.map((employee) => (
            <div key={employee._id} className="employee-card">
              <div className="employee-card-header">
                <h2>
                  {employee.firstName} {employee.lastName}
                </h2>
                <span className="employee-role-badge">
                  {employee.department?.name}
                </span>
              </div>

              <div className="employee-card-details">
                <p>
                  <span>Position</span>
                  <strong>{employee.position?.title}</strong>
                </p>
                <p>
                  <span>Phone</span>
                  <strong>{employee.phone}</strong>
                </p>
              </div>

              <div className="employee-card-footer">
                <Link
                  to={`/employees/${employee._id}`}
                  className="employee-details-link"
                >
                  See Employee Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="employee-empty-state">
          <p>No employees found.</p>
        </div>
      )}
    </div>
  );
};

export default EmployeeList;
