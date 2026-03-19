import api from "./api";

async function login(email, password) {
  const response = await api.post("/auth/login", { email, password });
  return response.data; // { token, user }
}

const AuthService = { login };
export default AuthService;
