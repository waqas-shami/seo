import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API_URL = `${BACKEND_URL}/api`;

// Contact Form Submission
export const submitContact = async (contactData) => {
  try {
    const response = await axios.post(`${API_URL}/contact`, contactData);
    return response.data;
  } catch (error) {
    console.error('Error submitting contact:', error);
    throw error;
  }
};

// Lead Capture
export const submitLead = async (leadData) => {
  try {
    const response = await axios.post(`${API_URL}/leads`, leadData);
    return response.data;
  } catch (error) {
    console.error('Error submitting lead:', error);
    throw error;
  }
};

// Get Testimonials
export const getTestimonials = async (limit = 10) => {
  try {
    const response = await axios.get(`${API_URL}/testimonials`, {
      params: { limit }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching testimonials:', error);
    return [];
  }
};

// Get Portfolio Items
export const getPortfolio = async (limit = 10) => {
  try {
    const response = await axios.get(`${API_URL}/portfolio`, {
      params: { limit }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching portfolio:', error);
    return [];
  }
};

export default {
  submitContact,
  submitLead,
  getTestimonials,
  getPortfolio
};
