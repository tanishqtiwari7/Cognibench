import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL, 
});


const LoginChecker = async (email, password) => {
  try {
    const response = await api.post("/login", { email, password });
    return response.data; // { message, token }
  } catch (error) {
    throw error;
  }
};

const getProfile = async () => {
  const token = localStorage.getItem("token");
  const response = await api.get("/profile", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

const SignupUser = async (email, password) => {
  try {
    const response = await api.post("/signup", { email, password });
    return response.data; // includes token
  } catch (error) {
    throw error;
  }
};

export { LoginChecker, getProfile, SignupUser };
