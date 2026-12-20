import api from "./api";

const createOneEmployee = async (formData) => {
  const response = await api.post("/employees", formData);

  return response.data;
};

const getAllEmployees = async () => {
  const response = await api.get("/employees");

  return response.data;
};

const searchEmployees = async (searchParam, departmentParams) => {
  const response = await api.get(
    `/employees?q=${searchParam}&department=${departmentParams}`,
  );

  return response.data;
};

const getOneEmployee = async (employeeId) => {
  const response = await api.get(`/employees/${employeeId}`);

  return response.data;
};

const updateOneEmployee = async (employeeId, formData) => {
  const response = await api.put(`/employees/${employeeId}`, formData);

  return response.data;
};

export {
  createOneEmployee,
  getAllEmployees,
  getOneEmployee,
  updateOneEmployee,
  searchEmployees,
};
