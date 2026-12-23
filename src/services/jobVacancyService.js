import api from "./api";

const createOneVacancy = async (formData) => {
  const response = await api.post("/job-vacancies", formData);

  return response.data;
};

const getAllVacancies = async () => {
  const response = await api.get("/job-vacancies");

  return response.data;
};

const getOneVacancy = async (vacancyId) => {
  const response = await api.get(`/job-vacancies/${vacancyId}`);

  return response.data;
};

const updateOneVacancy = async (vacancyId, formData) => {
  const response = await api.put(`/job-vacancies/${vacancyId}`, formData);

  return response.data;
};

const deleteOneVacancy = async (vacancyId) => {
  const response = await api.delete(`/job-vacancies/${vacancyId}`);

  return response.data;
};

const getVacancyCandidates = async (vacancyId) => {
  const response = await api.get(`/job-vacancies/${vacancyId}/candidates`);

  return response.data;
};

export {
  createOneVacancy,
  getAllVacancies,
  getOneVacancy,
  updateOneVacancy,
  deleteOneVacancy,
  getVacancyCandidates,
};
