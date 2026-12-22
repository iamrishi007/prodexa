import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import { toast } from "sonner";

import {
    useTaskById,
    useUpdateTask,
} from "../features/tasks/hooks/useTasks";

import Loader from "../components/ui/Loader";

const initialFormData = {
    title: "",
    description: "",
    status: "pending",
    priority: "medium",
};

export default function EditTaskPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    // Form state
    const [formData, setFormData] = useState({ ...initialFormData });

    // Fetch existing task
    const {
        data,
        isLoading,
        isError,
    } = useTaskById(id);

    // Update task mutation
    const updateTaskMutation = useUpdateTask();

    // Handle API response
    const task = data?.data ?? data;

    // Populate form when task data is available
    useEffect(() => {
        if (!task) return;

        setFormData({
            title: task.title || "",
            description: task.description || "",
            status: task.status || "pending",
            priority: task.priority || "medium",
        });
    }, [task]);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();

        const trimmedTitle = formData.title.trim();

        if (!trimmedTitle) {
            toast.error("Task title is required");
            return;
        }

        const taskData = {
            ...formData,
            title: trimmedTitle,
            description: formData.description.trim(),
        };

        updateTaskMutation.mutate(
            {
                id,
                taskData,
            },
            {
                onSuccess: () => {
                    toast.success("Task updated successfully!");
                    navigate(`/tasks/${id}`);
                },
                onError: (error) => {
                    toast.error(
                        error?.response?.data?.message ||
                        "Failed to update task. Please try again."
                    );
                },
            }
        );
    };

    // Loading state
    if (isLoading) {
        return <Loader />;
    }

    // Error state
    if (isError || !task?.id) {
        return (
            <div className="rounded-xl border border-[#383838] bg-[#252525] p-6 text-center">
                <p className="text-sm text-gray-400">
                    Unable to load task. Please try again.
                </p>

                <button
                    type="button"
                    onClick={() => navigate("/tasks")}
                    className="mt-4 text-sm font-medium text-[#E94B9B] hover:text-[#d83d8c]"
                >
                    Back to Tasks
                </button>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-3xl space-y-5">

            {/* Header */}
            <div className="flex items-center gap-3">
                <button
                    type="button"
                    onClick={() => navigate(`/tasks/${id}`)}
                    className="rounded-lg border border-[#383838] bg-[#252525] p-2 text-gray-300 transition hover:bg-[#303030]"
                >
                    <ArrowLeft size={17} />
                </button>

                <div>
                    <p className="mb-1 text-xs text-[#A1A1AA]">
                        My Tasks / Edit Task
                    </p>

                    <h1 className="text-xl font-semibold text-white">
                        Edit Task
                    </h1>

                    <p className="mt-1 text-sm text-gray-400">
                        Update your task details and manage its status.
                    </p>
                </div>
            </div>

            {/* Edit Task Form */}
            <form
                onSubmit={handleSubmit}
                className="space-y-5 rounded-xl border border-[#383838] bg-[#202020] p-5 sm:p-6"
            >

                {/* Task Title */}
                <div>
                    <label
                        htmlFor="title"
                        className="mb-2 block text-sm font-medium text-gray-300"
                    >
                        Task Title *
                    </label>

                    <input
                        id="title"
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Enter task title"
                        maxLength={150}
                        required
                        className="w-full rounded-lg border border-[#383838] bg-[#252525] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-[#E94B9B]"
                    />
                </div>

                {/* Description */}
                <div>
                    <label
                        htmlFor="description"
                        className="mb-2 block text-sm font-medium text-gray-300"
                    >
                        Description
                    </label>

                    <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Enter task description"
                        rows={5}
                        className="w-full resize-none rounded-lg border border-[#383838] bg-[#252525] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-[#E94B9B]"
                    />
                </div>

                {/* Status and Priority */}
                <div className="grid gap-4 sm:grid-cols-2">

                    {/* Status */}
                    <div>
                        <label
                            htmlFor="status"
                            className="mb-2 block text-sm font-medium text-gray-300"
                        >
                            Status
                        </label>

                        <select
                            id="status"
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-[#383838] bg-[#252525] px-4 py-3 text-sm text-white outline-none transition focus:border-[#E94B9B]"
                        >
                            <option value="pending">Pending</option>
                            <option value="in_progress">In Progress</option>
                            <option value="completed">Completed</option>
                        </select>
                    </div>

                    {/* Priority */}
                    <div>
                        <label
                            htmlFor="priority"
                            className="mb-2 block text-sm font-medium text-gray-300"
                        >
                            Priority
                        </label>

                        <select
                            id="priority"
                            name="priority"
                            value={formData.priority}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-[#383838] bg-[#252525] px-4 py-3 text-sm text-white outline-none transition focus:border-[#E94B9B]"
                        >
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                        </select>
                    </div>
                </div>

                {/* Form Actions */}
                <div className="flex justify-end gap-3 border-t border-[#383838] pt-5">

                    <button
                        type="button"
                        onClick={() => navigate(`/tasks/${id}`)}
                        disabled={updateTaskMutation.isPending}
                        className="rounded-lg border border-[#383838] px-4 py-2.5 text-sm text-gray-300 transition hover:bg-[#303030] disabled:opacity-50"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        disabled={updateTaskMutation.isPending}
                        className="flex items-center gap-2 rounded-lg bg-[#E94B9B] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#d83d8c] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <Save size={16} />

                        {updateTaskMutation.isPending
                            ? "Updating..."
                            : "Save Changes"}
                    </button>

                </div>
            </form>
        </div>
    );
}