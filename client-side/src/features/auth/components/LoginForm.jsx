
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { loginUser } from "../services/auth.service";
import { useAuth } from "../../../context/AuthContext";

export default function LoginForm() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = async (data) => {
        try {
            setLoading(true);

            const response = await loginUser(data);

            // Adjust these fields to match your actual Go API response.
            const token = response.token || response.access_token;
            const user = response.user;

            if (!token) {
                throw new Error("Authentication token was not returned");
            }

            login(user, token);

            toast.success("Login successful!");

            navigate("/dashboard", { replace: true });

        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                error.message ||
                "Login failed. Please check your credentials."
            );
        } finally {
            setLoading(false);
        }
    };

    const inputClass =
        "w-full rounded-xl border border-[#383838] bg-[#252525] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-600 transition focus:border-pink-500";

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

            {/* Email */}
            <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                    Email Address
                </label>

                <input
                    type="email"
                    placeholder="you@example.com"
                    className={inputClass}
                    {...register("email", {
                        required: "Email is required",
                        pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: "Enter a valid email address",
                        },
                    })}
                />

                {errors.email && (
                    <p className="mt-2 text-xs text-red-400">
                        {errors.email.message}
                    </p>
                )}
            </div>

            {/* Password */}
            <div>
                <div className="mb-2 flex items-center justify-between">
                    <label className="text-sm font-medium text-gray-300">
                        Password
                    </label>
                </div>

                <div className="relative">
                    <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        className={`${inputClass} pr-12`}
                        {...register("password", {
                            required: "Password is required",
                        })}
                    />

                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                    >
                        {showPassword ? (
                            <EyeOff size={18} />
                        ) : (
                            <Eye size={18} />
                        )}
                    </button>
                </div>

                {errors.password && (
                    <p className="mt-2 text-xs text-red-400">
                        {errors.password.message}
                    </p>
                )}
            </div>

            {/* Submit */}
            <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-pink-600 to-purple-600 py-3.5 font-semibold transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
                {loading ? (
                    <>
                        <Loader2 size={18} className="animate-spin" />
                        Signing in...
                    </>
                ) : (
                    "Sign In"
                )}
            </button>

        </form>
    );
}
