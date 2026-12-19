import api from "./api";

const createOneRequest = async (formData) => {
  const response = await api.post("/requests", formData);

  return response.data;
};

const getAllRequests = async () => {
  const response = await api.get("/requests");

  return response.data;
};

const getMyRequests = async () => {
  const response = await api.get("/requests/my-requests");

  return response.data;
};

const getOneRequest = async (requestId) => {
  const response = await api.get(`/requests/${requestId}`);

  return response.data;
};

const updateOneRequest = async (requestId, formData) => {
  const response = await api.put(`/requests/${requestId}`, formData);

  return response.data;
};

const reviewRequest = async (requestId, formData) => {
  const response = await api.post(`/requests/${requestId}/review`, formData);

  return response.data;
};

export {
  createOneRequest,
  getAllRequests,
  getMyRequests,
  getOneRequest,
  updateOneRequest,
  reviewRequest,
};
