import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
    Plus,
    Search,
    ListTodo,
    Filter,
} from "lucide-react";

import useTasks from "../features/tasks/hooks/useTasks";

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

export default function TasksPage() {
    const navigate = useNavigate();

    const { data, isLoading, error } = useTasks();

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [priorityFilter, setPriorityFilter] = useState("all");

    const tasks = Array.isArray(data)
        ? data
        : Array.isArray(data?.data)
            ? data.data
            : [];

    // Search and filter tasks
    const filteredTasks = useMemo(() => {
        return tasks.filter((task) => {
            const matchesSearch =
                task.title?.toLowerCase().includes(search.toLowerCase()) ||
                task.description?.toLowerCase().includes(search.toLowerCase());

            const matchesStatus =
                statusFilter === "all" || task.status === statusFilter;

            const matchesPriority =
                priorityFilter === "all" || task.priority === priorityFilter;

            return matchesSearch && matchesStatus && matchesPriority;
        });
    }, [tasks, search, statusFilter, priorityFilter]);

    return (
        <div className="space-y-8 text-white">

            {/* Header */}
            <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold sm:text-3xl">
                        My Tasks
                    </h1>

                    <p className="mt-2 text-sm text-gray-400">
                        Manage, organize and track all your tasks.
                    </p>
                </div>

                <button
                    onClick={() => navigate("/tasks/create")}
                    className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 px-5 py-3 text-sm font-semibold transition hover:opacity-90"
                >
                    <Plus size={19} />
                    Create Task
                </button>
            </section>

            {/* Task Count */}
            <section className="rounded-2xl border border-[#383838] bg-[#252525] p-5">
                <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-pink-500/10 p-3">
                        <ListTodo className="text-pink-400" size={23} />
                    </div>

                    <div>
                        <p className="text-sm text-gray-400">
                            Total Tasks
                        </p>

                        <h2 className="text-2xl font-bold">
                            {tasks.length}
                        </h2>
                    </div>
                </div>
            </section>

            {/* Search and Filters */}
            <section className="rounded-2xl border border-[#383838] bg-[#252525] p-5">

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

                    {/* Search */}
                    <div className="relative">
                        <Search
                            size={19}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                        />

                        <input
                            type="text"
                            placeholder="Search tasks..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full rounded-xl border border-[#383838] bg-[#1C1C1C] py-3 pl-10 pr-4 text-sm text-white outline-none transition focus:border-pink-500"
                        />
                    </div>

                    {/* Status Filter */}
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="rounded-xl border border-[#383838] bg-[#1C1C1C] px-4 py-3 text-sm text-white outline-none focus:border-pink-500"
                    >
                        <option value="all">All Status</option>
                        <option value="pending">Pending</option>
                        <option value="in_progress">In Progress</option>
                        <option value="completed">Completed</option>
                    </select>

                    {/* Priority Filter */}
                    <select
                        value={priorityFilter}
                        onChange={(e) => setPriorityFilter(e.target.value)}
                        className="rounded-xl border border-[#383838] bg-[#1C1C1C] px-4 py-3 text-sm text-white outline-none focus:border-pink-500"
                    >
                        <option value="all">All Priorities</option>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                    </select>

                </div>

                <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
                    <Filter size={14} />
                    Showing {filteredTasks.length} of {tasks.length} tasks
                </div>
            </section>

            {/* Tasks List */}
            <section className="overflow-hidden rounded-2xl border border-[#383838] bg-[#252525]">

                {isLoading ? (
                    <p className="py-16 text-center text-gray-400">
                        Loading tasks...
                    </p>
                ) : error ? (
                    <p className="py-16 text-center text-red-400">
                        Failed to load tasks.
                    </p>
                ) : filteredTasks.length === 0 ? (
                    <div className="py-16 text-center">
                        <ListTodo
                            size={40}
                            className="mx-auto mb-3 text-gray-500"
                        />

                        <h3 className="font-semibold text-white">
                            No tasks found
                        </h3>

                        <p className="mt-2 text-sm text-gray-400">
                            Try changing your search or filters.
                        </p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[700px] text-left">

                            <thead>
                                <tr className="border-b border-[#383838] text-xs uppercase tracking-wider text-gray-500">
                                    <th className="px-5 py-4 font-medium">Task</th>
                                    <th className="px-5 py-4 font-medium">Status</th>
                                    <th className="px-5 py-4 font-medium">Priority</th>
                                    <th className="px-5 py-4 font-medium">Created</th>
                                    <th className="px-5 py-4 font-medium">Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredTasks.map((task) => (
                                    <tr
                                        key={task.id}
                                        className="border-b border-[#383838] transition hover:bg-white/[0.02]"
                                    >
                                        <td className="px-5 py-4">
                                            <h3 className="font-medium text-white">
                                                {task.title}
                                            </h3>

                                            <p className="mt-1 max-w-[220px] truncate text-xs text-gray-400">
                                                {task.description || "No description"}
                                            </p>
                                        </td>

                                        <td className="px-5 py-4">
                                            <span className={`rounded-full border px-3 py-1 text-xs capitalize ${statusStyles[task.status] || "bg-gray-500/10 text-gray-400"}`}>
                                                {task.status?.replace("_", " ")}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4">
                                            <span className={`rounded-full border px-3 py-1 text-xs capitalize ${priorityStyles[task.priority] || "bg-gray-500/10 text-gray-400"}`}>
                                                {task.priority}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4 text-xs text-gray-400">
                                            {task.created_at
                                                ? new Date(task.created_at).toLocaleDateString()
                                                : "N/A"}
                                        </td>

                                        <td className="px-5 py-4">
                                            <button
                                                onClick={() => navigate(`/tasks/${task.id}`)}
                                                className="text-sm font-medium text-pink-400 hover:text-pink-300"
                                            >
                                                View Details
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>

                        </table>
                    </div>
                )}
            </section>

        </div>
    );
}