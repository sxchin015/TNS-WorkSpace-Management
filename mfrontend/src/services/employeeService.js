import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_URL,
  timeout: 8000,
  headers: {
    "Content-Type": "application/json",
  },
});

export const employeeService = {
  async getAll() {
    const response = await api.get("/employees");
    return response.data;
  },

  async create(employee) {
    const response = await api.post("/employees", employee);
    return response.data;
  },

  async update(id, employee) {
    const response = await api.put(`/employees/${id}`, employee);
    return response.data;
  },

  async remove(id) {
    const response = await api.delete(`/employees/${id}`);
    return response.data;
  },

  async health() {
    const response = await api.get("/health");
    return response.data;
  },
};

export default api;
