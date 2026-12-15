import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getAllDepartments } from "../../services/departmentService";

const DepartmentList = () => {
  const [departments, setDepartments] = useState([]);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      const respones = await getAllDepartments();

      setDepartments(respones);
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);
  return (
    <div>
      <h1>Department List</h1>
      {error}
      {departments.length > 0
        ? departments.map((department) => (
            <div key={department._id}>
              <p>Name: {department.name}</p>
              <p>Descrption: {department.description}</p>
              {department.manager ? (
                <p>
                  Manager: {department.manager.firstName}{" "}
                  {department.manager.lastName}
                </p>
              ) : (
                <p>No Manager</p>
              )}

              <p>Department Status: {department.status}</p>
              <Link to={`/departments/${department._id}/edit`}>
                Edit Department
              </Link>
            </div>
          ))
        : null}
    </div>
  );
};

export default DepartmentList;
