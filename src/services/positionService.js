import api from "./api";

const createOnePosition = async (formData) => {
  const response = await api.post("/positions", formData);

  return response.data;
};

const getAllPositions = async () => {
  const response = await api.get("/positions");

  return response.data;
};

const getOnePosition = async (positionId) => {
  const response = await api.get(`/positions/${positionId}`);

  return response.data;
};

const updateOnePosition = async (positionId, formData) => {
  const response = await api.put(`/positions/${positionId}`, formData);

  return response.data;
};

export {
  createOnePosition,
  getAllPositions,
  getOnePosition,
  updateOnePosition,
};
