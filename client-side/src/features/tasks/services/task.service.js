import api from "../../../lib/axios";

// Get all tasks
export const getAllTasks = async () => {
    const response = await api.get("/api/tasks");
    return response.data;
};

// Create task
export const createTasks = async (taskData) => {
    const response = await api.post("/api/tasks", taskData);
    return response.data;
};

// Get task by ID
export const getTaskById = async (id) => {
    const response = await api.get(`/api/tasks/${id}`);
    return response.data;
};

// Update task
export const updateTask = async ({ id, taskData }) => {
    const response = await api.patch(`/api/tasks/${id}`, taskData);
    return response.data;
};


export const deleteTask = async (id) => {
    const response = await api.delete(`/api/tasks/${id}`);
    return response.data;
};