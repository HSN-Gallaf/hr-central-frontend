import { useEffect, useState } from "react";
import {
  getAllEmployees,
  searchEmployees,
} from "../../services/employeeService";
import { Link } from "react-router";
import { getAllDepartments } from "../../services/departmentService";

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
    <div>
      <h1>Employee List</h1>
      {error}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="searchInput"
          id="searchInput"
          value={searchInput.searchInput}
          onChange={handleChange}
        />
        <select
          name="department"
          id="department"
          value={searchInput.department}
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
        <button>Search</button>
      </form>

      {employees.length > 0
        ? employees.map((employee) => (
            <div key={employee._id}>
              <p>
                Name: {employee.firstName} {employee.lastName}
              </p>
              <p>Phone: {employee.phone}</p>
              <p>Department: {employee.department.name}</p>
              <p>Position: {employee.position.title}</p>
              <Link to={`/employees/${employee._id}`}>
                See Employee Details
              </Link>
            </div>
          ))
        : null}
    </div>
  );
};

export default EmployeeList;
