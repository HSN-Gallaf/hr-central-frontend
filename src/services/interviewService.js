import api from "./api";

const createOneInterview = async (formData) => {
  const response = await api.post("/interviews", formData);

  return response.data;
};

const getAllInterviews = async () => {
  const response = await api.get("/interviews");

  return response.data;
};

const getOneInterview = async (interviewId) => {
  const response = await api.get(`/interviews/${interviewId}`);

  return response.data;
};

const updateOneInterview = async (interviewId, formData) => {
  const response = await api.put(`/interviews/${interviewId}`, formData);

  return response.data;
};

const deleteOneInterview = async (interviewId) => {
  const response = await api.delete(`/interviews/${interviewId}`);

  return response.data;
};

const getMyInterviews = async () => {
  const response = await api.get("/interviews/my-interviews");

  return response.data;
};

export {
  createOneInterview,
  getAllInterviews,
  getOneInterview,
  updateOneInterview,
  deleteOneInterview,
  getMyInterviews,
};
