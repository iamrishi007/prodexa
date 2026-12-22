import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { useCreateTask } from "../features/tasks/hooks/useTasks";

const initialFormData = {
    title: "",
    description: "",
    status: "pending",
    priority: "medium",
};

export default function CreateTaskPage() {
    const navigate = useNavigate();
    const createTaskMutation = useCreateTask();

    const [formData, setFormData] = useState(initialFormData);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        createTaskMutation.mutate(formData, {
            onSuccess: () => {
                toast.success("Task created successfully!");

                // Reset all form fields
                setFormData({ ...initialFormData });

                // Reset mutation state
                createTaskMutation.reset();
            },

            onError: (error) => {
                toast.error(
                    error?.response?.data?.message ||
                    "Failed to create task. Please try again."
                );
            },
        });
    };

    const inputStyles =
        "w-full rounded-lg border border-[#383838] bg-[#252525] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#71717A] focus:border-[#E94B9B]";

    const labelStyles =
        "mb-2 block text-sm font-medium text-[#D4D4D8]";

    return (
        <main className="min-h-screen bg-[#171717] p-4 text-white sm:p-6 lg:p-8">

            {/* Header */}
            <div className="mb-8">
                <button
                    type="button"
                    onClick={() => navigate("/tasks")}
                    className="mb-4 text-sm text-[#A1A1AA] transition hover:text-[#E94B9B]"
                >
                    ← Back to Tasks
                </button>

                <h1 className="text-2xl font-bold sm:text-3xl">
                    Create New Task
                </h1>

                <p className="mt-2 text-sm text-[#A1A1AA]">
                    Add a new task and organize your workflow.
                </p>
            </div>

            {/* Form Card */}
            <div className="max-w-3xl rounded-xl border border-[#383838] bg-[#202020] p-5 shadow-lg sm:p-8">

                <form onSubmit={handleSubmit} className="space-y-6">

                    {/* Task Title */}
                    <div>
                        <label className={labelStyles}>
                            Task Title <span className="text-red-400">*</span>
                        </label>

                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="Enter task title"
                            required
                            className={inputStyles}
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label className={labelStyles}>
                            Description
                        </label>

                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Describe your task..."
                            rows="5"
                            className={`${inputStyles} resize-none`}
                        />
                    </div>

                    {/* Status and Priority */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                        {/* Status */}
                        <div>
                            <label className={labelStyles}>
                                Status
                            </label>

                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className={inputStyles}
                            >
                                <option value="pending">Pending</option>
                                <option value="in_progress">In Progress</option>
                                <option value="completed">Completed</option>
                            </select>
                        </div>

                        {/* Priority */}
                        <div>
                            <label className={labelStyles}>
                                Priority
                            </label>

                            <select
                                name="priority"
                                value={formData.priority}
                                onChange={handleChange}
                                className={inputStyles}
                            >
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                            </select>
                        </div>

                    </div>

                    {/* API Error */}
                    {createTaskMutation.isError && (
                        <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
                            {createTaskMutation.error?.response?.data?.message ||
                                "Failed to create task. Please try again."}
                        </div>
                    )}

                    {/* Buttons */}
                    <div className="flex flex-col-reverse justify-end gap-3 border-t border-[#383838] pt-6 sm:flex-row">

                        <button
                            type="button"
                            onClick={() => navigate("/tasks")}
                            className="rounded-lg border border-[#383838] px-6 py-3 text-sm font-medium text-[#D4D4D8] transition hover:bg-[#303030]"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={createTaskMutation.isPending}
                            className="rounded-lg bg-gradient-to-r from-[#E94B9B] to-purple-600 px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {createTaskMutation.isPending
                                ? "Creating Task..."
                                : "Create Task"}
                        </button>

                    </div>

                </form>
            </div>
        </main>
    );
}