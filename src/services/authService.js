import api from "./api";

async function signUp(formData) {
  const response = await api.post("/auth/sign-up", formData);
}

async function signIn(formData) {
  const response = await api.post("/auth/sign-in", formData);
  localStorage.setItem("token", response.data.accessToken);
  return response.data.user;
}

async function getCurrentUser() {
  const response = await api.get("/auth/me");

  return response.data;
}

function logout() {
  localStorage.removeItem("token");
}

const resetPassword = async (formData) => {
  const response = await api.put("/auth/activate", formData);

  return response.data;
};

const getAllUsers = async () => {
  const response = await api.get("/auth/users");

  return response.data;
};

export { signUp, signIn, getCurrentUser, logout, resetPassword, getAllUsers };
