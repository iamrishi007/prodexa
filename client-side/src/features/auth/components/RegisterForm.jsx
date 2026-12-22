
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { registerUser } from "../services/auth.service";

export default function RegisterForm() {
    const navigate = useNavigate();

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

            const response = await registerUser(data);

            toast.success(
                response?.message || "Account created successfully!"
            );

            navigate("/login");
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Registration failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    const inputClass =
        "w-full rounded-xl border border-[#383838] bg-[#252525] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-600 focus:border-pink-500";

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

            {/* Full Name */}
            <div>
                <label className="mb-2 block text-sm text-gray-300">
                    Full Name
                </label>

                <input
                    type="text"
                    placeholder="Enter your full name"
                    className={inputClass}
                    {...register("name", {
                        required: "Name is required",
                        minLength: {
                            value: 2,
                            message: "Name must contain at least 2 characters",
                        },
                    })}
                />

                {errors.name && (
                    <p className="mt-2 text-xs text-red-400">
                        {errors.name.message}
                    </p>
                )}
            </div>

            {/* Email */}
            <div>
                <label className="mb-2 block text-sm text-gray-300">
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
                <label className="mb-2 block text-sm text-gray-300">
                    Password
                </label>

                <div className="relative">
                    <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Create a password"
                        className={`${inputClass} pr-12`}
                        {...register("password", {
                            required: "Password is required",
                            minLength: {
                                value: 8,
                                message: "Password must contain at least 8 characters",
                            },
                        })}
                    />

                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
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

         

            {/* Submit Button */}
            <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-pink-600 to-purple-600 py-3.5 font-semibold transition hover:opacity-90 disabled:opacity-60"
            >
                {loading ? (
                    <>
                        <Loader2 size={18} className="animate-spin" />
                        Creating account...
                    </>
                ) : (
                    "Create Account"
                )}
            </button>

        </form>
    );
}
