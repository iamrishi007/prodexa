import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import {
    getAllTasks,
    createTasks,
    getTaskById,
    updateTask,
    deleteTask 
} from "../services/task.service";

// Fetch all tasks
export default function useTasks() {
    return useQuery({
        queryKey: ["tasks"],
        queryFn: getAllTasks,
    });
}

// Create a task
export function useCreateTask() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createTasks,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["tasks"] });
        },
    });
}

// Fetch task by ID
export function useTaskById(id) {
    return useQuery({
        queryKey: ["tasks", id],
        queryFn: () => getTaskById(id),
        enabled: !!id,
    });
}


// Update task
export function useUpdateTask() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updateTask,

        onSuccess: () => {
            // Refresh task list
            queryClient.invalidateQueries({
                queryKey: ["tasks"],
            });
        },
    });
}


export function useDeleteTask() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteTask,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["tasks"],
            });
        },
    });
}