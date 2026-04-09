import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// ✅ Create Lead
export const createLead = (data) => API.post("/leads", data);
export const saveRateQuery = (data) =>
  API.post("/rate-query", data);