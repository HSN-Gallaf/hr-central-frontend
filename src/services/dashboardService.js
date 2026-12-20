import api from "./api";

const getEmployeeStatistics = async () => {
  const response = await api.get("/dashboard/employees-statistics");

  return response.data;
};

const getRequestStatistics = async () => {
  const response = await api.get("/dashboard/requests-statistics");

  return response.data;
};

const getReviewStatistics = async () => {
  const response = await api.get("/dashboard/reviews-statistics");

  return response.data;
};

export { getEmployeeStatistics, getRequestStatistics, getReviewStatistics };
