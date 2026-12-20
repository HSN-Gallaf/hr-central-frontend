import api from "./api";

const getEmployeeStatistics = async () => {
  const response = await api.get("/dashbaord/employees-statistics");

  return response.data;
};

const getRequestStatistics = async () => {
  const response = await api.get("/dashbaord/requests-statistics");

  return response.data;
};

const getReviewStatistics = async () => {
  const response = await api.get("/dashbaord/reviews-statistics");

  return response.data;
};

export { getEmployeeStatistics, getRequestStatistics, getReviewStatistics };
