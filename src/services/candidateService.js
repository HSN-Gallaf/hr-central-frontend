import api from "./api";

const createOneCandidate = async (formData) => {
  const response = await api.post("/candidates", formData);

  return response.data;
};

const getAllCandidates = async () => {
  const response = await api.get("/candidates");

  return response.data;
};

const getOneCandidate = async (candidateId) => {
  const response = await api.get(`/candidates/${candidateId}`);

  return response.data;
};

const updateOneCandidate = async (candidateId, formData) => {
  const response = await api.put(`/candidates/${candidateId}`, formData);

  return response.data;
};

const updateCandidateStatus = async (candidateId, statusData) => {
  const response = await api.patch(
    `/candidates/${candidateId}/status`,
    statusData,
  );

  return response.data;
};

const deleteOneCandidate = async (candidateId) => {
  const response = await api.delete(`/candidates/${candidateId}`);

  return response.data;
};

const getMyCandidates = async () => {
  const response = await api.get("/candidates/my-candidates");

  return response.data;
};

export {
  createOneCandidate,
  getAllCandidates,
  getOneCandidate,
  updateOneCandidate,
  updateCandidateStatus,
  deleteOneCandidate,
  getMyCandidates,
};
