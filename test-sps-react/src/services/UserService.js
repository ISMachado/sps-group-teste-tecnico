import api from "./api";

class UserService {
  async list() {
    const response = await api.get("/users");
    return response.data;
  }

  async get(id) {
    const response = await api.get("/users");
    return response.data.find((u) => u.id === Number(id));
  }

  async create(data) {
    const response = await api.post("/users", data);
    return response.data;
  }

  async update(id, data) {
    const response = await api.put(`/users/${id}`, data);
    return response.data;
  }

  async delete(id) {
    const response = await api.delete(`/users/${id}`);
    return response.data;
  }
}

const userServiceInstance = new UserService();
export default userServiceInstance;
