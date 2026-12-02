import axios from "axios";

const API_URL = "http://localhost:5000/api/destinations";

// =====================================================
// GET ALL DESTINATIONS
// =====================================================
export const getDestinations = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

// =====================================================
// GET SINGLE DESTINATION
// =====================================================
export const getDestination = async (slug) => {
    const response = await axios.get(`${API_URL}/${slug}`);
    return response.data;
};