import { useEffect, useState } from "react";
import { getAllEmployees } from "../../services/employeeService";
import { Link } from "react-router";

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      const response = await getAllEmployees();

      setEmployees(response);
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>
      <h1>Employee List</h1>
      {error}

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
