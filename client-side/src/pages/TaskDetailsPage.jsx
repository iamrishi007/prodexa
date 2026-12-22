
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    CalendarDays,
    Clock3,
    Flag,
    FileText,
    Hash,
    Pencil,
    Trash2,
} from "lucide-react";
import { toast } from "sonner";

import {
    useTaskById,
    useDeleteTask,
} from "../features/tasks/hooks/useTasks";

import Loader from "../components/ui/Loader";
import Badge from "../components/ui/Badge";
import ConfirmDialog from "../components/common/ConfirmDialog";

export default function TaskDetailsPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [showDeleteDialog, setShowDeleteDialog] = useState(false);

    const { data, isLoading, isError } = useTaskById(id);
    const deleteMutation = useDeleteTask();

    const task = data?.data ?? data;

    const handleDelete = () => {
        deleteMutation.mutate(id, {
            onSuccess: () => {
                toast.success("Task deleted successfully!");
                setShowDeleteDialog(false);
                navigate("/tasks");
            },
            onError: (error) => {
                toast.error(
                    error?.response?.data?.message ||
                    "Failed to delete task. Please try again."
                );
            },
        });
    };

    if (isLoading) return <Loader />;

    if (isError) {
        return (
            <div className="rounded-lg border border-red-500/20 bg-[#252525] p-6 text-center">
                <p className="text-sm text-red-400">
                    Failed to load task details.
                </p>

                <button
                    type="button"
                    onClick={() => navigate("/tasks")}
                    className="mt-3 text-sm text-[#E94B9B] hover:underline"
                >
                    Back to Tasks
                </button>
            </div>
        );
    }

    if (!task || !task.id) {
        return (
            <div className="rounded-lg border border-[#383838] bg-[#252525] p-6 text-center">
                <p className="text-sm text-gray-400">
                    Task not found.
                </p>

                <button
                    type="button"
                    onClick={() => navigate("/tasks")}
                    className="mt-3 text-sm text-[#E94B9B] hover:underline"
                >
                    Back to Tasks
                </button>
            </div>
        );
    }

    const formatDate = (date) => {
        if (!date) return "N/A";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    const priorityStyles = {
        low: "border-blue-500/20 bg-blue-500/10 text-blue-400",
        medium: "border-yellow-500/20 bg-yellow-500/10 text-yellow-400",
        high: "border-red-500/20 bg-red-500/10 text-red-400",
    };

    const priority = task.priority?.toLowerCase();

    return (
        <div className="mx-auto max-w-4xl space-y-5">

            {/* Header */}
            <div className="flex items-center gap-3">
                <button
                    type="button"
                    onClick={() => navigate("/tasks")}
                    className="rounded-lg border border-[#383838] bg-[#252525] p-2 text-gray-300 transition hover:bg-[#303030] hover:text-white"
                >
                    <ArrowLeft size={17} />
                </button>

                <div>
                    <p className="mb-1 text-xs text-[#A1A1AA]">
                        My Tasks / Task Details
                    </p>

                    <h1 className="text-xl font-semibold text-white">
                        Task Details
                    </h1>
                </div>
            </div>

            {/* Main Card */}
            <div className="overflow-hidden rounded-xl border border-[#383838] bg-[#202020]">

                {/* Task Header */}
                <div className="border-b border-[#383838] p-5 sm:p-6">
                    <div className="flex flex-wrap items-start justify-between gap-4">

                        <div className="max-w-2xl">
                            <div className="mb-3 flex items-center gap-2 text-xs text-[#A1A1AA]">
                                <FileText
                                    size={15}
                                    className="text-[#E94B9B]"
                                />
                                Task Information
                            </div>

                            <h2 className="text-xl font-semibold leading-snug text-white">
                                {task.title}
                            </h2>
                        </div>

                        {/* Status, Priority and Actions */}
                        <div className="flex flex-wrap items-center gap-2">

                            <Badge>
                                {task.status?.replace("_", " ")}
                            </Badge>

                            <span
                                className={`rounded-full border px-3 py-1 text-xs font-medium capitalize ${
                                    priorityStyles[priority] ||
                                    "border-[#383838] bg-[#252525] text-gray-300"
                                }`}
                            >
                                {task.priority || "No priority"}
                            </span>

                            {/* Edit Button */}
                            <button
                                type="button"
                                onClick={() => navigate(`/tasks/${id}/edit`)}
                                className="flex items-center gap-2 rounded-lg border border-[#383838] bg-[#252525] px-3 py-2 text-sm text-gray-300 transition hover:border-[#E94B9B] hover:bg-[#303030] hover:text-white"
                            >
                                <Pencil size={15} />
                                Edit Task
                            </button>

                            {/* Delete Button */}
                            <button
                                type="button"
                                onClick={() => setShowDeleteDialog(true)}
                                className="flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-400 transition hover:bg-red-500/20"
                            >
                                <Trash2 size={15} />
                                Delete
                            </button>

                        </div>
                    </div>
                </div>

                {/* Task Content */}
                <div className="space-y-6 p-5 sm:p-6">

                    {/* Description */}
                    <section>
                        <h3 className="mb-3 text-sm font-medium text-white">
                            Description
                        </h3>

                        <div className="rounded-lg border border-[#383838] bg-[#252525] p-4">
                            <p className="whitespace-pre-wrap text-sm leading-6 text-gray-300">
                                {task.description || "No description provided."}
                            </p>
                        </div>
                    </section>

                    {/* Overview */}
                    <section>
                        <h3 className="mb-3 text-sm font-medium text-white">
                            Task Overview
                        </h3>

                        <div className="grid gap-3 sm:grid-cols-3">

                            <div className="rounded-lg border border-[#383838] bg-[#252525] p-4">
                                <div className="mb-2 flex items-center gap-2 text-xs text-[#A1A1AA]">
                                    <Hash size={15} />
                                    Task ID
                                </div>

                                <p className="text-sm font-medium text-white">
                                    #{task.id}
                                </p>
                            </div>

                            <div className="rounded-lg border border-[#383838] bg-[#252525] p-4">
                                <div className="mb-2 flex items-center gap-2 text-xs text-[#A1A1AA]">
                                    <Flag size={15} />
                                    Priority
                                </div>

                                <p className="text-sm font-medium capitalize text-white">
                                    {task.priority || "N/A"}
                                </p>
                            </div>

                            <div className="rounded-lg border border-[#383838] bg-[#252525] p-4">
                                <div className="mb-2 flex items-center gap-2 text-xs text-[#A1A1AA]">
                                    <FileText size={15} />
                                    Status
                                </div>

                                <p className="text-sm font-medium capitalize text-white">
                                    {task.status?.replace("_", " ") || "N/A"}
                                </p>
                            </div>

                        </div>
                    </section>

                    {/* Timeline */}
                    <section>
                        <h3 className="mb-3 text-sm font-medium text-white">
                            Timeline
                        </h3>

                        <div className="grid gap-3 sm:grid-cols-2">

                            <div className="flex items-center gap-3 rounded-lg border border-[#383838] bg-[#252525] p-4">
                                <CalendarDays
                                    size={18}
                                    className="text-[#E94B9B]"
                                />

                                <div>
                                    <p className="text-xs text-[#A1A1AA]">
                                        Created At
                                    </p>

                                    <p className="mt-1 text-sm font-medium text-white">
                                        {formatDate(task.created_at)}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 rounded-lg border border-[#383838] bg-[#252525] p-4">
                                <Clock3
                                    size={18}
                                    className="text-[#E94B9B]"
                                />

                                <div>
                                    <p className="text-xs text-[#A1A1AA]">
                                        Last Updated
                                    </p>

                                    <p className="mt-1 text-sm font-medium text-white">
                                        {formatDate(task.updated_at)}
                                    </p>
                                </div>
                            </div>

                        </div>
                    </section>

                </div>
            </div>

            {/* Delete Confirmation Dialog */}
            <ConfirmDialog
                isOpen={showDeleteDialog}
                title="Delete Task"
                message={`Are you sure you want to delete "${task.title}"? This action cannot be undone.`}
                confirmText="Delete Task"
                cancelText="Cancel"
                onConfirm={handleDelete}
                onCancel={() => setShowDeleteDialog(false)}
                isLoading={deleteMutation.isPending}
            />

        </div>
    );
}