import { useEffect, useState } from "react";
import { getOneEmployee } from "../../services/employeeService";
import { Link, useParams } from "react-router";

const EmployeeDetails = () => {
  const { employeeId } = useParams();

  const [employee, setEmployee] = useState({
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
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      const response = await getOneEmployee(employeeId);

      setEmployee({
        ...response.employee,
        username: response.user.username,
        role: response.user.role,
      });
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>
      <h1>Employee Details</h1>
      {error}
      <p>
        Name: {employee.firstName} {employee.lastName}
      </p>
      <p>Username: {employee.username}</p>
      <p>Phone: {employee.phone}</p>
      <p>City: {employee.city}</p>
      <p>Hire Date: {employee.hireDate}</p>
      <p>Employment Status: {employee.employmentStatus}</p>
      <p>salary: {employee.salary}</p>
      <p>Employment Type: {employee.employmentType}</p>
      <p>Department: {employee.department.name}</p>
      <p>Position: {employee.position.title}</p>
      <p>Account Type: {employee.role}</p>
      <Link to={`/employees/${employee._id}/edit`}>Edit Employee</Link>
    </div>
  );
};

export default EmployeeDetails;
