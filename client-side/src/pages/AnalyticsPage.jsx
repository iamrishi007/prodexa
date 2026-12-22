import { useMemo } from "react";
import {
    CheckCircle2,
    Clock3,
    ListTodo,
    TrendingUp,
    Activity,
} from "lucide-react";

import useTasks from "../features/tasks/hooks/useTasks";
import TaskStatusChart from "../features/analytics/components/TaskStatusChart";
import PriorityChart from "../features/analytics/components/PriorityChart";
import Loader from "../components/ui/Loader";

export default function AnalyticsPage() {
    const { data, isLoading, isError } = useTasks();

    const tasks = Array.isArray(data)
        ? data
        : Array.isArray(data?.data)
            ? data.data
            : [];

    const analytics = useMemo(() => {
        const total = tasks.length;

        const completed = tasks.filter(
            (task) => task.status === "completed"
        ).length;

        const pending = tasks.filter(
            (task) => task.status === "pending"
        ).length;

        const inProgress = tasks.filter(
            (task) => task.status === "in_progress"
        ).length;

        const completionRate = total
            ? Math.round((completed / total) * 100)
            : 0;

        return {
            total,
            completed,
            pending,
            inProgress,
            completionRate,
        };
    }, [tasks]);

    const statCards = [
        {
            title: "Total Tasks",
            value: analytics.total,
            icon: ListTodo,
            description: "All your tasks",
            iconColor: "text-blue-400",
            iconBg: "bg-blue-500/10",
        },
        {
            title: "Completed",
            value: analytics.completed,
            icon: CheckCircle2,
            description: "Successfully completed",
            iconColor: "text-green-400",
            iconBg: "bg-green-500/10",
        },
        {
            title: "In Progress",
            value: analytics.inProgress,
            icon: Activity,
            description: "Currently working",
            iconColor: "text-yellow-400",
            iconBg: "bg-yellow-500/10",
        },
        {
            title: "Pending",
            value: analytics.pending,
            icon: Clock3,
            description: "Waiting to start",
            iconColor: "text-purple-400",
            iconBg: "bg-purple-500/10",
        },
    ];

    if (isLoading) return <Loader />;

    if (isError) {
        return (
            <div className="rounded-xl border border-red-500/20 bg-[#252525] p-6 text-center">
                <p className="text-sm text-red-400">
                    Failed to load analytics. Please try again.
                </p>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-7xl space-y-6">

            {/* Page Header */}
            <div>
                <p className="text-xs text-[#A1A1AA]">
                    Workspace / Analytics
                </p>

                <h1 className="mt-2 text-2xl font-semibold text-white">
                    Analytics Overview
                </h1>

                <p className="mt-1 text-sm text-gray-400">
                    Track your productivity and monitor task performance.
                </p>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {statCards.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div
                            key={stat.title}
                            className="rounded-xl border border-[#383838] bg-[#202020] p-5 transition hover:border-[#E94B9B]/40"
                        >
                            <div className="flex items-center justify-between">
                                <p className="text-sm text-gray-400">
                                    {stat.title}
                                </p>

                                <div className={`rounded-lg p-2 ${stat.iconBg}`}>
                                    <Icon size={19} className={stat.iconColor} />
                                </div>
                            </div>

                            <h2 className="mt-4 text-3xl font-semibold text-white">
                                {stat.value}
                            </h2>

                            <p className="mt-1 text-xs text-gray-500">
                                {stat.description}
                            </p>
                        </div>
                    );
                })}
            </div>

            {/* Completion Rate */}
            <div className="rounded-xl border border-[#383838] bg-[#202020] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="text-base font-semibold text-white">
                            Task Completion Rate
                        </h2>

                        <p className="mt-1 text-xs text-gray-400">
                            Percentage of tasks completed successfully.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 text-green-400">
                        <TrendingUp size={17} />

                        <span className="text-xl font-semibold">
                            {analytics.completionRate}%
                        </span>
                    </div>
                </div>

                <div className="mt-5 h-3 overflow-hidden rounded-full bg-[#383838]">
                    <div
                        className="h-full rounded-full bg-gradient-to-r from-[#E94B9B] to-purple-500 transition-all duration-500"
                        style={{ width: `${analytics.completionRate}%` }}
                    />
                </div>

                <div className="mt-3 flex justify-between text-xs text-gray-400">
                    <span>{analytics.completed} completed</span>
                    <span>{analytics.total} total tasks</span>
                </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">

                <div className="rounded-xl border border-[#383838] bg-[#202020] p-5">
                    <h2 className="mb-5 text-base font-semibold text-white">
                        Task Status Distribution
                    </h2>

                    <TaskStatusChart tasks={tasks} />
                </div>

                <div className="rounded-xl border border-[#383838] bg-[#202020] p-5">
                    <h2 className="mb-5 text-base font-semibold text-white">
                        Task Priority Distribution
                    </h2>

                    <PriorityChart tasks={tasks} />
                </div>

            </div>

        </div>
    );
}