import { CalendarDays, ClipboardList } from "lucide-react";
import useTasks from "../hooks/useTasks";

const statusStyles = {
    pending: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    in_progress: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    completed: "bg-green-500/10 text-green-400 border-green-500/20",
};

const priorityStyles = {
    low: "bg-gray-500/10 text-gray-400 border-gray-500/20",
    medium: "bg-orange-500/10 text-orange-400 border-orange-500/20",
    high: "bg-red-500/10 text-red-400 border-red-500/20",
};

export default function TaskTable() {
    const { data, isLoading, error } = useTasks();

    if (isLoading) {
        return (
            <div className="py-10 text-center text-gray-400">
                Loading tasks...
            </div>
        );
    }

    if (error) {
        return (
            <div className="py-10 text-center text-red-400">
                Failed to load tasks. Please try again.
            </div>
        );
    }

const tasks = Array.isArray(data)
    ? data
    : Array.isArray(data?.data)
        ? data.data
        : [];
    // Display only the latest five tasks
    const recentTasks = [...tasks]
        .sort(
            (a, b) =>
                new Date(b.created_at) - new Date(a.created_at)
        )
        .slice(0, 5);

    if (recentTasks.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-12 text-center">
                <ClipboardList size={40} className="mb-3 text-gray-500" />

                <h3 className="font-semibold text-white">
                    No tasks yet
                </h3>

                <p className="mt-2 text-sm text-gray-400">
                    Create your first task to get started.
                </p>
            </div>
        );
    }

    return (
        <div className="w-full">

            {/* Table Header */}
            <div className="mb-5">
                <h2 className="text-lg font-semibold text-white">
                    My Recent Tasks
                </h2>

                <p className="mt-1 text-sm text-gray-400">
                    Your latest five tasks
                </p>
            </div>

            {/* Responsive Table */}
            <div className="w-full overflow-x-auto">
                <table className="w-full min-w-[650px] text-left">

                    <thead>
                        <tr className="border-b border-[#383838] text-xs uppercase tracking-wider text-gray-500">
                            <th className="px-4 py-4 font-medium">Task</th>
                            <th className="px-4 py-4 font-medium">Status</th>
                            <th className="px-4 py-4 font-medium">Priority</th>
                            <th className="px-4 py-4 font-medium">Created</th>
                        </tr>
                    </thead>

                    <tbody>
                        {recentTasks.map((task) => (
                            <tr
                                key={task.id}
                                className="border-b border-[#383838] transition hover:bg-white/[0.02]"
                            >
                                {/* Task Details */}
                                <td className="px-4 py-4">
                                    <h3 className="font-medium text-white">
                                        {task.title}
                                    </h3>

                                    <p className="mt-1 max-w-[220px] truncate text-xs text-gray-400">
                                        {task.description || "No description"}
                                    </p>
                                </td>

                                {/* Status */}
                                <td className="px-4 py-4">
                                    <span
                                        className={`inline-flex rounded-full border px-3 py-1 text-xs font-medium ${
                                            statusStyles[task.status] ||
                                            "bg-gray-500/10 text-gray-400"
                                        }`}
                                    >
                                        {task.status?.replace("_", " ")}
                                    </span>
                                </td>

                                {/* Priority */}
                                <td className="px-4 py-4">
                                    <span
                                        className={`inline-flex rounded-full border px-3 py-1 text-xs font-medium ${
                                            priorityStyles[task.priority] ||
                                            "bg-gray-500/10 text-gray-400"
                                        }`}
                                    >
                                        {task.priority}
                                    </span>
                                </td>

                                {/* Created Date */}
                                <td className="px-4 py-4">
                                    <div className="flex items-center gap-2 text-xs text-gray-400">
                                        <CalendarDays size={14} />

                                        {task.created_at
                                            ? new Date(task.created_at).toLocaleDateString()
                                            : "N/A"}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>

                </table>
            </div>

        </div>
    );
}