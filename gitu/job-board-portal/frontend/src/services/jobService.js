import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const jobService = {
  getAllJobs: async (params = {}) => {
    const response = await axios.get(`${API_BASE_URL}/jobs`, { params });
    return response.data;
  },

  getJobById: async (id) => {
    const response = await axios.get(`${API_BASE_URL}/jobs/${id}`);
    return response.data;
  },

  createJob: async (jobData) => {
    const response = await axios.post(`${API_BASE_URL}/jobs`, jobData);
    return response.data;
  },

  getFilterOptions: async () => {
    const response = await axios.get(`${API_BASE_URL}/jobs/filters/options`);
    return response.data;
  },
};

export { jobService };
