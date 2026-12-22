
import { Link } from "react-router-dom";
import {
    ArrowRight,
    CheckCircle2,
    ClipboardList,
    Clock3,
    BarChart3,
    ShieldCheck,
    Zap,
    Target,
    Check,
} from "lucide-react";

const features = [
    {
        icon: ClipboardList,
        title: "Smart Task Management",
        description:
            "Create, organize, update and manage all your personal tasks from one centralized workspace.",
    },
    {
        icon: Target,
        title: "Stay Focused",
        description:
            "Prioritize important work, track progress and keep your daily goals moving forward.",
    },
    {
        icon: BarChart3,
        title: "Track Your Progress",
        description:
            "Get a clear overview of completed, pending and in-progress tasks through visual analytics.",
    },
    {
        icon: ShieldCheck,
        title: "Private & Secure",
        description:
            "Your personal workspace is protected with secure authentication and individual task access.",
    },
];

const benefits = [
    "Organize your daily activities",
    "Manage task priorities",
    "Track your productivity",
    "Access your tasks anytime",
];

export default function HomePage() {
    return (
        <main className="min-h-screen overflow-hidden bg-[#171717] text-white">

            {/* Navbar */}
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">

                <Link to="/" className="flex items-center gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-pink-500 to-purple-600">
                        <CheckCircle2 size={23} />
                    </div>

                    <span className="text-xl font-bold tracking-tight">
                        Prodexa<span className="text-pink-500">Task</span>
                    </span>
                </Link>

                <div className="hidden items-center gap-8 text-sm text-gray-400 md:flex">
                    <a href="#features" className="transition hover:text-white">
                        Features
                    </a>
                    <a href="#about" className="transition hover:text-white">
                        About
                    </a>
                </div>

                <div className="flex items-center gap-3">
                    <Link
                        to="/login"
                        className="rounded-lg px-4 py-2 text-sm font-medium text-gray-300 transition hover:text-white"
                    >
                        Login
                    </Link>

                    <Link
                        to="/register"
                        className="rounded-lg bg-pink-600 px-5 py-2.5 text-sm font-semibold transition hover:bg-pink-700"
                    >
                        Get Started
                    </Link>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-2 lg:px-10 lg:py-28">

                <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-pink-600/10 blur-[120px]" />

                <div className="relative z-10">

                    <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-pink-500/20 bg-pink-500/10 px-4 py-2 text-sm text-pink-400">
                        <Zap size={15} />
                        Your productivity, simplified
                    </div>

                    <h1 className="max-w-2xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
                        Organize your work.
                        <span className="mt-2 block bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
                            Achieve more.
                        </span>
                    </h1>

                    <p className="mt-7 max-w-xl text-base leading-8 text-gray-400 sm:text-lg">
                        Take control of your day with ZidioTask. Manage personal
                        tasks, set priorities, monitor your progress and turn
                        your everyday goals into meaningful achievements.
                    </p>

                    <div className="mt-9 flex flex-wrap gap-4">

                        <Link
                            to="/register"
                            className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-pink-600 to-purple-600 px-7 py-4 font-semibold shadow-lg shadow-pink-600/20 transition hover:-translate-y-1 hover:shadow-pink-600/30"
                        >
                            Start Managing Tasks
                            <ArrowRight
                                size={18}
                                className="transition group-hover:translate-x-1"
                            />
                        </Link>

                        <Link
                            to="/login"
                            className="rounded-xl border border-[#3A3A3A] bg-[#222222] px-7 py-4 font-semibold text-gray-300 transition hover:border-pink-500/50 hover:text-white"
                        >
                            Sign In
                        </Link>

                    </div>

                    <div className="mt-10 flex flex-wrap gap-6 text-sm text-gray-500">
                        <span className="flex items-center gap-2">
                            <Check size={16} className="text-pink-500" />
                            Easy to use
                        </span>

                        <span className="flex items-center gap-2">
                            <Check size={16} className="text-pink-500" />
                            Track your goals
                        </span>

                        <span className="flex items-center gap-2">
                            <Check size={16} className="text-pink-500" />
                            Stay productive
                        </span>
                    </div>

                </div>

                {/* Dashboard Preview */}
                <div className="relative z-10">

                    <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-purple-600/10 blur-[100px]" />

                    <div className="relative rounded-2xl border border-[#383838] bg-[#202020] p-5 shadow-2xl sm:p-7">

                        <div className="mb-7 flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500">
                                    Personal Workspace
                                </p>
                                <h2 className="mt-1 text-xl font-semibold">
                                    My Dashboard
                                </h2>
                            </div>

                            <div className="rounded-xl bg-pink-500/10 p-3 text-pink-400">
                                <ClipboardList size={22} />
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-2 gap-4">

                            <div className="rounded-xl border border-[#383838] bg-[#282828] p-4">
                                <div className="flex items-center justify-between">
                                    <p className="text-sm text-gray-400">
                                        Total Tasks
                                    </p>
                                    <ClipboardList
                                        size={17}
                                        className="text-pink-400"
                                    />
                                </div>
                                <h3 className="mt-3 text-3xl font-bold">24</h3>
                                <p className="mt-1 text-xs text-gray-500">
                                    Your task overview
                                </p>
                            </div>

                            <div className="rounded-xl border border-[#383838] bg-[#282828] p-4">
                                <div className="flex items-center justify-between">
                                    <p className="text-sm text-gray-400">
                                        Completed
                                    </p>
                                    <CheckCircle2
                                        size={17}
                                        className="text-green-400"
                                    />
                                </div>
                                <h3 className="mt-3 text-3xl font-bold">16</h3>
                                <p className="mt-1 text-xs text-green-400">
                                    Great progress!
                                </p>
                            </div>

                        </div>

                        {/* Task List */}
                        <div className="mt-7">

                            <div className="mb-4 flex items-center justify-between">
                                <h3 className="font-semibold">Today's Tasks</h3>
                                <span className="text-xs text-gray-500">
                                    Preview
                                </span>
                            </div>

                            <div className="space-y-3">

                                {[
                                    {
                                        title: "Complete project documentation",
                                        time: "10:30 AM",
                                        status: "Completed",
                                        color: "text-green-400 bg-green-400/10",
                                        done: true,
                                    },
                                    {
                                        title: "Review development tasks",
                                        time: "12:00 PM",
                                        status: "In Progress",
                                        color: "text-blue-400 bg-blue-400/10",
                                        done: false,
                                    },
                                    {
                                        title: "Plan tomorrow's priorities",
                                        time: "04:00 PM",
                                        status: "Pending",
                                        color: "text-yellow-400 bg-yellow-400/10",
                                        done: false,
                                    },
                                ].map((task, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center justify-between gap-3 rounded-xl border border-[#383838] bg-[#282828] p-3"
                                    >
                                        <div className="flex min-w-0 items-center gap-3">
                                            <div
                                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                                                    task.done
                                                        ? "border-green-500 bg-green-500 text-white"
                                                        : "border-gray-600"
                                                }`}
                                            >
                                                {task.done && (
                                                    <Check size={12} />
                                                )}
                                            </div>

                                            <div className="min-w-0">
                                                <p className="truncate text-sm font-medium">
                                                    {task.title}
                                                </p>
                                                <p className="mt-1 flex items-center gap-1 text-xs text-gray-500">
                                                    <Clock3 size={12} />
                                                    {task.time}
                                                </p>
                                            </div>
                                        </div>

                                        <span
                                            className={`shrink-0 rounded-md px-2 py-1 text-[10px] font-medium ${task.color}`}
                                        >
                                            {task.status}
                                        </span>
                                    </div>
                                ))}

                            </div>
                        </div>

                        {/* Progress */}
                        <div className="mt-7 rounded-xl border border-[#383838] bg-[#282828] p-4">
                            <div className="mb-3 flex justify-between text-sm">
                                <span className="text-gray-400">
                                    Weekly productivity
                                </span>
                                <span className="font-semibold text-pink-400">
                                    75%
                                </span>
                            </div>

                            <div className="h-2 overflow-hidden rounded-full bg-[#3A3A3A]">
                                <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-pink-500 to-purple-500" />
                            </div>
                        </div>

                    </div>
                </div>

            </section>

            {/* Features Section */}
            <section
                id="features"
                className="border-t border-[#2A2A2A] bg-[#1C1C1C] px-6 py-24 lg:px-10"
            >
                <div className="mx-auto max-w-7xl">

                    <div className="mx-auto max-w-2xl text-center">
                        <span className="text-sm font-semibold uppercase tracking-widest text-pink-500">
                            Everything you need
                        </span>

                        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                            Make productivity your habit.
                        </h2>

                        <p className="mt-5 leading-7 text-gray-400">
                            A simple and powerful workspace designed to help
                            you organize your responsibilities and stay on top
                            of what matters.
                        </p>
                    </div>

                    <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

                        {features.map((feature, index) => {
                            const Icon = feature.icon;

                            return (
                                <div
                                    key={index}
                                    className="rounded-2xl border border-[#383838] bg-[#252525] p-6 transition duration-300 hover:-translate-y-2 hover:border-pink-500/50"
                                >
                                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-pink-500/10 text-pink-400">
                                        <Icon size={24} />
                                    </div>

                                    <h3 className="text-lg font-semibold">
                                        {feature.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-gray-400">
                                        {feature.description}
                                    </p>
                                </div>
                            );
                        })}

                    </div>
                </div>
            </section>

            {/* About Section */}
            <section
                id="about"
                className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-2 lg:px-10"
            >
                <div>
                    <span className="text-sm font-semibold uppercase tracking-widest text-pink-500">
                        Work smarter every day
                    </span>

                    <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
                        Your goals deserve a better management system.
                    </h2>

                    <p className="mt-5 leading-8 text-gray-400">
                        Stop keeping everything in your head. ZidioTask gives
                        you a dedicated place to capture ideas, organize tasks,
                        manage priorities and understand your productivity.
                    </p>

                    <div className="mt-7 space-y-4">
                        {benefits.map((benefit) => (
                            <div
                                key={benefit}
                                className="flex items-center gap-3 text-sm text-gray-300"
                            >
                                <CheckCircle2
                                    size={18}
                                    className="shrink-0 text-pink-500"
                                />
                                {benefit}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="rounded-2xl border border-[#383838] bg-gradient-to-br from-[#292029] to-[#222222] p-8 sm:p-12">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-pink-500/15 text-pink-400">
                        <Zap size={30} />
                    </div>

                    <h3 className="mt-8 text-2xl font-bold">
                        Small steps. Big achievements.
                    </h3>

                    <p className="mt-4 leading-8 text-gray-400">
                        Every completed task brings you one step closer to
                        your goals. Build consistency, maintain focus and
                        make every day count.
                    </p>

                    <Link
                        to="/register"
                        className="mt-8 inline-flex items-center gap-2 font-semibold text-pink-400 transition hover:text-pink-300"
                    >
                        Create your workspace
                        <ArrowRight size={18} />
                    </Link>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-[#2A2A2A] bg-[#1C1C1C] px-6 py-8">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-gray-500 sm:flex-row">

                    <p>
                        © {new Date().getFullYear()} Rushikesh Gaware. All rights reserved.
                    </p>

                    <p>
                        Organize better. Achieve more.
                    </p>

                </div>
            </footer>

        </main>
    );
}