import { useNavigate } from "react-router-dom";
import {
    CheckCircle2,
    Clock3,
    ListTodo,
    Plus,
    TrendingUp,
    Activity,
} from "lucide-react";
import TaskStatusChart from "../features/analytics/components/TaskStatusChart";
import PriorityChart from "../features/analytics/components/PriorityChart";
import TaskTable from "../features/tasks/components/TaskTable";
import useTasks from "../features/tasks/hooks/useTasks";

export default function DashboardPage() {
    const navigate = useNavigate();

    const { data, isLoading, error } = useTasks();

    // Handle different possible API response structures
    const tasks = Array.isArray(data)
        ? data
        : Array.isArray(data?.data)
            ? data.data
            : [];

    // Calculate dashboard statistics
    const totalTasks = tasks.length;

    const pendingTasks = tasks.filter(
        (task) => task.status === "pending"
    ).length;

    const inProgressTasks = tasks.filter(
        (task) => task.status === "in_progress"
    ).length;

    const completedTasks = tasks.filter(
        (task) => task.status === "completed"
    ).length;

    const stats = [
        {
            title: "Total Tasks",
            value: totalTasks,
            icon: ListTodo,
            description: "All your tasks",
        },
        {
            title: "Pending Tasks",
            value: pendingTasks,
            icon: Clock3,
            description: "Waiting to start",
        },
        {
            title: "In Progress",
            value: inProgressTasks,
            icon: Activity,
            description: "Currently working",
        },
        {
            title: "Completed",
            value: completedTasks,
            icon: CheckCircle2,
            description: "Successfully finished",
        },
    ];

    return (
        <div className="min-h-screen space-y-8 bg-[#171717] p-4 text-white sm:p-6 lg:p-8">

            {/* Welcome Section */}
            <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

                <div>
                    <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                        Welcome back 🙂!
                    </h1>

                    <p className="mt-2 text-sm text-gray-400 sm:text-base">
                        Here's your productivity overview. Keep up the great work!
                    </p>
                </div>

                <button
                    onClick={() => navigate("/tasks/create")}
                    className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
                >
                    <Plus size={19} />
                    Create New Task
                </button>

            </section>

            {/* Statistics Cards */}
            <section>
                <div className="mb-5 flex items-center justify-between">
                    <h2 className="text-lg font-semibold">
                        Overview
                    </h2>

                    <span className="text-xs text-gray-500">
                        Your task statistics
                    </span>
                </div>

                {isLoading ? (
                    <p className="text-sm text-gray-400">
                        Loading statistics...
                    </p>
                ) : error ? (
                    <p className="text-sm text-red-400">
                        Unable to load task statistics.
                    </p>
                ) : (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

                        {stats.map((stat) => {
                            const Icon = stat.icon;

                            return (
                                <div
                                    key={stat.title}
                                    className="rounded-2xl border border-[#383838] bg-[#252525] p-5 transition hover:border-pink-500/50"
                                >
                                    <div className="flex items-center justify-between">

                                        <div>
                                            <p className="text-sm text-gray-400">
                                                {stat.title}
                                            </p>

                                            <h3 className="mt-3 text-3xl font-bold">
                                                {stat.value}
                                            </h3>

                                            <p className="mt-2 text-xs text-gray-500">
                                                {stat.description}
                                            </p>
                                        </div>

                                        <div className="rounded-xl bg-pink-500/10 p-3">
                                            <Icon
                                                size={24}
                                                className="text-pink-400"
                                            />
                                        </div>

                                    </div>
                                </div>
                            );
                        })}

                    </div>
                )}
            </section>

            {/* Productivity Summary */}
            {!isLoading && !error && (
                <section className="rounded-2xl border border-[#383838] bg-[#252525] p-5">

                    <div className="flex items-center gap-3">
                        <TrendingUp className="text-pink-400" size={22} />

                        <h2 className="font-semibold">
                            Productivity Summary
                        </h2>
                    </div>

                    <div className="mt-5 flex items-center justify-between text-sm">
                        <span className="text-gray-400">
                            Task completion rate
                        </span>

                        <span className="font-semibold text-green-400">
                            {totalTasks > 0
                                ? Math.round((completedTasks / totalTasks) * 100)
                                : 0}%
                        </span>
                    </div>

                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#383838]">
                        <div
                            className="h-full rounded-full bg-gradient-to-r from-pink-500 to-purple-500 transition-all"
                            style={{
                                width: `${
                                    totalTasks > 0
                                        ? (completedTasks / totalTasks) * 100
                                        : 0
                                }%`,
                            }}
                        />
                    </div>

                </section>
            )}
{/* Analytics Charts */}
<section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
    <TaskStatusChart tasks={tasks} />
    <PriorityChart tasks={tasks} />
</section>
            {/* Recent Tasks */}
            <section className="space-y-5">

                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-lg font-semibold">
                            Recent Tasks
                        </h2>

                        <p className="mt-1 text-sm text-gray-400">
                            Overview of your tasks
                        </p>
                    </div>

                    <button
                        onClick={() => navigate("/tasks")}
                        className="text-sm font-medium text-pink-400 transition hover:text-pink-300"
                    >
                        View All →
                    </button>
                </div>

                <div className="overflow-hidden rounded-2xl border border-[#383838] bg-[#252525] p-4 sm:p-6">
                    <TaskTable />
                </div>

            </section>

        </div>
    );
}