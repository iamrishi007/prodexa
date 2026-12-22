import api from "../../../lib/axios";

export const registerUser = async (userData) => {
    const response = await api.post("/api/auth/register", userData);

    return response.data;
};


// Login
export const loginUser = async (credentials) => {
    const response = await api.post("/api/auth/login", credentials);
    return response.data;
}