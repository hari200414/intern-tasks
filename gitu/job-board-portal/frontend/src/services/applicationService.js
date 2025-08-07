import axios from "axios";

const API_URL = "http://localhost:5000/api/applications";

export const applicationService = {
  // Submit new application
  submitApplication: async (applicationData) => {
    try {
      const response = await axios.post(API_URL, applicationData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get applications for a specific job
  getJobApplications: async (jobId) => {
    try {
      const response = await axios.get(`${API_URL}/job/${jobId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get applications for a user
  getUserApplications: async (email) => {
    try {
      const response = await axios.get(`${API_URL}/user/${email}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get specific application details
  getApplicationDetails: async (applicationId) => {
    try {
      const response = await axios.get(`${API_URL}/${applicationId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Update application status
  updateApplicationStatus: async (applicationId, status) => {
    try {
      const response = await axios.put(`${API_URL}/${applicationId}/status`, {
        status,
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get application statistics for a job
  getApplicationStats: async (jobId) => {
    try {
      const response = await axios.get(`${API_URL}/stats/${jobId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};
