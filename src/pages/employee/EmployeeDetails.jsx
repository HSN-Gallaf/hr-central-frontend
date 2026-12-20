import { useEffect, useState } from "react";
import { getOneEmployee } from "../../services/employeeService";
import { Link, useParams } from "react-router";
import "./employees.css";

const EmployeeDetails = () => {
  const { employeeId } = useParams();

  const [employee, setEmployee] = useState({
    firstName: "",
    lastName: "",
    username: "",
    phone: "",
    city: "",
    hireDate: "",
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
  }, [employeeId]);

  return (
    <div className="container page">
      <div className="employee-page-header employee-details-header">
        <div>
          <h1>Employee Details</h1>
          <p>
            {employee.firstName} {employee.lastName}
            {employee.position?.title ? ` · ${employee.position.title}` : ""}
          </p>
        </div>

        <div className="employee-details-actions">
          <Link to="/employees" className="btn btn-secondary">
            Back to List
          </Link>
          <Link
            to={`/employees/${employee._id}/edit`}
            className="btn btn-primary"
          >
            Edit Employee
          </Link>
        </div>
      </div>

      {error && <p className="employee-list-error">{error}</p>}

      <div className="employee-details-card">
        {/* Personal Information */}
        <div className="employee-form-section">
          <div className="employee-section-header">
            <h2>Personal Information</h2>
            <p>Contact and location details for this employee.</p>
          </div>

          <div className="employee-details-grid">
            <div className="employee-detail-item">
              <span>Full Name</span>
              <strong>
                {employee.firstName} {employee.lastName}
              </strong>
            </div>

            <div className="employee-detail-item">
              <span>Username / Email</span>
              <strong>{employee.username}</strong>
            </div>

            <div className="employee-detail-item">
              <span>Phone</span>
              <strong>{employee.phone}</strong>
            </div>

            <div className="employee-detail-item">
              <span>City</span>
              <strong>{employee.city}</strong>
            </div>
          </div>
        </div>

        {/* Employment Information */}
        <div className="employee-form-section">
          <div className="employee-section-header">
            <h2>Employment Information</h2>
            <p>Role, department, and compensation details.</p>
          </div>

          <div className="employee-details-grid">
            <div className="employee-detail-item">
              <span>Department</span>
              <strong>{employee.department?.name}</strong>
            </div>

            <div className="employee-detail-item">
              <span>Position</span>
              <strong>{employee.position?.title}</strong>
            </div>

            <div className="employee-detail-item">
              <span>Hire Date</span>
              <strong>{employee.hireDate}</strong>
            </div>

            <div className="employee-detail-item">
              <span>Employment Status</span>
              <strong>
                <span className="employee-role-badge">
                  {employee.employmentStatus}
                </span>
              </strong>
            </div>

            <div className="employee-detail-item">
              <span>Employment Type</span>
              <strong>{employee.employmentType}</strong>
            </div>

            <div className="employee-detail-item">
              <span>Salary</span>
              <strong>{employee.salary}</strong>
            </div>
          </div>
        </div>

        {/* Account Information */}
        <div className="employee-form-section employee-details-last-section">
          <div className="employee-section-header">
            <h2>Account Information</h2>
            <p>Application access level assigned to this employee.</p>
          </div>

          <div className="employee-details-grid">
            <div className="employee-detail-item">
              <span>Account Type</span>
              <strong>{employee.role}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDetails;
