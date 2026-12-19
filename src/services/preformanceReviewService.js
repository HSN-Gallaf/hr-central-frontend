import api from "./api";

const createOneReview = async (formData) => {
  const response = await api.post("/preformance-review", formData);

  return response.data;
};

const getAllReviews = async () => {
  const response = await api.get("/preformance-review");

  return response.data;
};

const getMyReviews = async () => {
  const response = await api.get("/preformance-review/my-reviews");

  return response.data;
};

const getOneReview = async (reviewId) => {
  const response = await api.get(`/preformance-review/${reviewId}`);

  return response.data;
};

const updateOneReview = async (reviewId, formData) => {
  const response = api.put(`/preformance-review/${reviewId}`, formData);

  return response.data;
};

const deleteOneReview = async (reviewId) => {
  const response = await api.delete(`/preformance-review/${reviewId}`);

  return response.data;
};

export {
  createOneReview,
  getAllReviews,
  getMyReviews,
  getOneReview,
  updateOneReview,
  deleteOneReview,
};
