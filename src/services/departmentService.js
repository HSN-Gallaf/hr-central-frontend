import api from "./api";

const createOneDepartement = async (formData) => {
  const response = await api.post("/departments", formData);

  return response.data;
};

const getAllManagers = async () => {
  const response = await api.get("/departments/managers");

  return response.data;
};

const getAllDepartments = async () => {
  const response = await api.get("/departments");

  return response.data;
};

const getOneDepartement = async (departmentId) => {
  const response = await api.get(`/departments/${departmentId}`);

  return response.data;
};

const updateOneDepartment = async (departmentId, formData) => {
  const response = await api.put(`/departments/${departmentId}`, formData);

  return response.data;
};

export {
  createOneDepartement,
  getAllManagers,
  getAllDepartments,
  getOneDepartement,
  updateOneDepartment,
};
