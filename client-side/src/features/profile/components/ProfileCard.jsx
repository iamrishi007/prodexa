import { useEffect, useState } from "react";
import {
    UserRound,
    Mail,
    Hash,
    Pencil,
    X,
} from "lucide-react";

import {
    useQuery,
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";

import { toast } from "sonner";

import { useAuth } from "../../../context/AuthContext";

import {
    getProfile,
    updateProfile,
} from "../services/profile.service";

export default function ProfileCard() {
    const { updateUser } = useAuth();
    const queryClient = useQueryClient();

    const [isEditing, setIsEditing] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
    });

    // 1. Fetch Profile
    const {
        data: profile,
        isLoading,
        isError,
        error,
    } = useQuery({
        queryKey: ["profile"],
        queryFn: getProfile,
    });

    // 2. Update form when profile data loads
    useEffect(() => {
        if (profile) {
            setFormData({
                name: profile.name || "",
                email: profile.email || "",
            });

            // Keep AuthContext synchronized
            updateUser(profile);
        }
    }, [profile]);

    // 3. Update Profile Mutation
    const updateMutation = useMutation({
        mutationFn: updateProfile,

        onSuccess: (updatedProfile) => {
            queryClient.setQueryData(
                ["profile"],
                updatedProfile
            );

            updateUser(updatedProfile);

            toast.success("Profile updated successfully!");

            setIsEditing(false);
        },

        onError: (error) => {
            toast.error(
                error.response?.data?.message ||
                "Failed to update profile"
            );
        },
    });

    // 4. Handle Input Changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // 5. Handle Form Submit
    const handleSubmit = (e) => {
        e.preventDefault();

        const name = formData.name.trim();
        const email = formData.email.trim();

        if (!name || !email) {
            toast.error("Name and email are required");
            return;
        }

        updateMutation.mutate({
            name,
            email,
        });
    };

    // 6. Loading State
    if (isLoading) {
        return (
            <div className="rounded-xl border border-[#383838] bg-[#202020] p-6 text-center text-gray-400">
                Loading profile...
            </div>
        );
    }

    // 7. Error State
    if (isError) {
        return (
            <div className="rounded-xl border border-[#383838] bg-[#202020] p-6 text-center">
                <p className="text-sm text-red-400">
                    {error.response?.data?.message ||
                        "Failed to load profile"}
                </p>

                <button
                    onClick={() =>
                        queryClient.invalidateQueries({
                            queryKey: ["profile"],
                        })
                    }
                    className="mt-3 text-sm text-[#E94B9B] hover:underline"
                >
                    Try Again
                </button>
            </div>
        );
    }

    const userId = profile?.id || "Unavailable";

    return (
        <div className="rounded-xl border border-[#383838] bg-[#202020] p-6">

            {/* Profile Header */}
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                <div className="flex items-center gap-4">

                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#E94B9B] to-purple-600 text-2xl font-semibold text-white">
                        {profile?.name ? (
                            profile.name.charAt(0).toUpperCase()
                        ) : (
                            <UserRound size={28} />
                        )}
                    </div>

                    <div>
                        <h2 className="text-lg font-semibold text-white">
                            {profile?.name}
                        </h2>

                        <p className="mt-1 text-sm text-gray-400">
                            {profile?.email}
                        </p>

                        <span className="mt-2 inline-block rounded-full bg-green-500/10 px-3 py-1 text-xs text-green-400">
                            Account Active
                        </span>
                    </div>

                </div>

                <button
                    type="button"
                    onClick={() => {
                        setFormData({
                            name: profile?.name || "",
                            email: profile?.email || "",
                        });

                        setIsEditing(true);
                    }}
                    className="flex items-center justify-center gap-2 rounded-lg bg-[#E94B9B] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#d83d8c]"
                >
                    <Pencil size={15} />
                    Edit Profile
                </button>

            </div>

            {/* Profile Information */}
            <div className="mt-7 grid gap-4 border-t border-[#383838] pt-6 sm:grid-cols-2">

                <div className="rounded-lg border border-[#383838] bg-[#252525] p-4">

                    <div className="flex items-center gap-2 text-xs text-gray-400">
                        <Hash size={15} />
                        User ID
                    </div>

                    <p className="mt-2 text-sm font-medium text-white">
                        #{userId}
                    </p>

                </div>

                <div className="rounded-lg border border-[#383838] bg-[#252525] p-4">

                    <div className="flex items-center gap-2 text-xs text-gray-400">
                        <Mail size={15} />
                        Email Address
                    </div>

                    <p className="mt-2 text-sm font-medium text-white">
                        {profile?.email}
                    </p>

                </div>

            </div>

            {/* Edit Profile Modal */}
            {isEditing && (

                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">

                    <form
                        onSubmit={handleSubmit}
                        className="w-full max-w-md rounded-xl border border-[#383838] bg-[#202020] p-6"
                    >

                        {/* Modal Header */}
                        <div className="mb-6 flex items-center justify-between">

                            <h3 className="text-lg font-semibold text-white">
                                Edit Profile
                            </h3>

                            <button
                                type="button"
                                onClick={() => setIsEditing(false)}
                                className="text-gray-400 hover:text-white"
                            >
                                <X size={20} />
                            </button>

                        </div>

                        {/* Form Fields */}
                        <div className="space-y-4">

                            <div>
                                <label className="mb-2 block text-sm text-gray-300">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter your name"
                                    required
                                    className="w-full rounded-lg border border-[#383838] bg-[#252525] px-4 py-3 text-sm text-white outline-none focus:border-[#E94B9B]"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm text-gray-300">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email"
                                    required
                                    className="w-full rounded-lg border border-[#383838] bg-[#252525] px-4 py-3 text-sm text-white outline-none focus:border-[#E94B9B]"
                                />
                            </div>

                        </div>

                        {/* Modal Actions */}
                        <div className="mt-6 flex justify-end gap-3">

                            <button
                                type="button"
                                onClick={() => setIsEditing(false)}
                                disabled={updateMutation.isPending}
                                className="rounded-lg border border-[#383838] px-4 py-2.5 text-sm text-gray-300 hover:bg-[#303030] disabled:opacity-50"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={updateMutation.isPending}
                                className="rounded-lg bg-[#E94B9B] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#d83d8c] disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {updateMutation.isPending
                                    ? "Saving..."
                                    : "Save Changes"}
                            </button>

                        </div>

                    </form>

                </div>

            )}

        </div>
    );
}