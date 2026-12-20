import api from "./api";

const createOneReview = async (formData) => {
  const response = await api.post("/preformance-reviews", formData);

  return response.data;
};

const getAllReviews = async () => {
  const response = await api.get("/preformance-reviews");

  return response.data;
};

const getMyReviews = async () => {
  const response = await api.get("/preformance-reviews/my-reviews");

  return response.data;
};

const getOneReview = async (reviewId) => {
  const response = await api.get(`/preformance-reviews/${reviewId}`);

  return response.data;
};

const updateOneReview = async (reviewId, formData) => {
  const response = api.put(`/preformance-reviews/${reviewId}`, formData);

  return response.data;
};

const deleteOneReview = async (reviewId) => {
  const response = await api.delete(`/preformance-reviews/${reviewId}`);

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
