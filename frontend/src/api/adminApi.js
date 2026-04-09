import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const getLeads = () => API.get("/leads");
export const getRateQueries = () => API.get("/rate-queries");
export const updateLeadStatus = (id, status) =>
  API.put(`/leads/${id}/status`, { status });