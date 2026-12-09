import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:3000/api/registrations"
});

// Get all registrations
export const getRegistrations = (eventName = "") => {
    return API.get("/", {
        params: eventName ? { eventName } : {}
    });
};

// Add registration
export const addRegistration = (data) => {
    return API.post("/", data);
};

// Update registration
export const updateRegistration = (id, data) => {
    return API.put(`/${id}`, data);
};

// Delete registration
export const deleteRegistration = (id) => {
    return API.delete(`/${id}`);
};

// Get event counts
export const getEventCounts = () => {
    return API.get("/counts");
};