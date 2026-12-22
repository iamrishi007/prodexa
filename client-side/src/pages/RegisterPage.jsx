
import { Link } from "react-router-dom";
import RegisterForm from "../features/auth/components/RegisterForm";
import { CheckCircle2, ShieldCheck, Zap } from "lucide-react";

export default function RegisterPage() {
    return (
        <main className="flex min-h-screen bg-[#171717] text-white">

            {/* Left Section */}
            <section className="relative hidden w-1/2 flex-col justify-between overflow-hidden border-r border-[#333333] bg-[#1D1D1D] p-12 lg:flex">

                <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-pink-600/10 blur-[120px]" />

                <Link to="/" className="relative z-10 flex items-center gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-pink-500 to-purple-600">
                        <CheckCircle2 size={23} />
                    </div>

                    <span className="text-xl font-bold">
                        Task<span className="text-pink-500">ora</span>
                    </span>
                </Link>

                <div className="relative z-10 max-w-lg">
                    <span className="rounded-full border border-pink-500/20 bg-pink-500/10 px-4 py-2 text-sm text-pink-400">
                        Your productivity starts here
                    </span>

                    <h1 className="mt-8 text-5xl font-bold leading-tight">
                        Organize your work.
                        <span className="mt-2 block bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
                            Own your day.
                        </span>
                    </h1>

                    <p className="mt-6 text-lg leading-8 text-gray-400">
                        Create your personal workspace, manage your tasks,
                        track your progress and achieve your goals with
                        Taskora.
                    </p>

                    <div className="mt-10 space-y-5">

                        <div className="flex items-center gap-4">
                            <div className="rounded-xl bg-pink-500/10 p-3 text-pink-400">
                                <Zap size={22} />
                            </div>
                            <div>
                                <h3 className="font-semibold">
                                    Stay productive
                                </h3>
                                <p className="text-sm text-gray-500">
                                    Organize your everyday activities.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="rounded-xl bg-purple-500/10 p-3 text-purple-400">
                                <ShieldCheck size={22} />
                            </div>
                            <div>
                                <h3 className="font-semibold">
                                    Secure workspace
                                </h3>
                                <p className="text-sm text-gray-500">
                                    Keep your personal tasks protected.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>

                <p className="relative z-10 text-sm text-gray-500">
                    © {new Date().getFullYear()} Taskora. All rights reserved.
                </p>
            </section>

            {/* Right Section */}
            <section className="flex flex-1 items-center justify-center px-6 py-12">

                <div className="w-full max-w-md">

                    <div className="mb-8 lg:hidden">
                        <Link to="/" className="flex items-center gap-2">
                            <div className="rounded-xl bg-gradient-to-br from-pink-500 to-purple-600 p-2">
                                <CheckCircle2 size={22} />
                            </div>
                            <span className="text-xl font-bold">
                                Task<span className="text-pink-500">ora</span>
                            </span>
                        </Link>
                    </div>

                    <div>
                        <h2 className="text-3xl font-bold">
                            Create your account
                        </h2>

                        <p className="mt-3 text-sm text-gray-400">
                            Get started with your personal productivity
                            workspace.
                        </p>
                    </div>

                    <div className="mt-8">
                        <RegisterForm />
                    </div>

                    <p className="mt-8 text-center text-sm text-gray-400">
                        Already have an account?{" "}
                        <Link
                            to="/login"
                            className="font-semibold text-pink-400 transition hover:text-pink-300"
                        >
                            Sign in
                        </Link>
                    </p>

                </div>
            </section>

        </main>
    );
}
