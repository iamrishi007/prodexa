import api from "../../../lib/axios";

// GET logged-in user's profile
export const getProfile = async () => {
    const response = await api.get("/api/users/profile");

    return response.data.data;
};

// UPDATE logged-in user's profile
export const updateProfile = async (profileData) => {
    const response = await api.patch(
        "/api/users/profile",
        profileData
    );

    return response.data.data;
};