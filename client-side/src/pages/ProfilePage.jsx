import { UserRound, ShieldCheck } from "lucide-react";
import ProfileCard from "../features/profile/components/ProfileCard";

export default function ProfilePage() {
    return (
        <div className="space-y-6">

            {/* Page Header */}
            <div>
                <h1 className="text-2xl font-bold text-white">
                    My Profile
                </h1>

                <p className="mt-1 text-sm text-gray-400">
                    Manage your personal information and account details.
                </p>
            </div>

            {/* Profile Information */}
            <ProfileCard />

            {/* Account Information */}
            <div className="rounded-xl border border-[#383838] bg-[#202020] p-6">

                <h2 className="mb-5 text-lg font-semibold text-white">
                    Account Information
                </h2>

                <div className="grid gap-4 sm:grid-cols-2">

                    <div className="flex items-center gap-3 rounded-lg border border-[#383838] bg-[#252525] p-4">
                        <div className="rounded-lg bg-green-500/10 p-3">
                            <ShieldCheck className="text-green-400" size={20} />
                        </div>

                        <div>
                            <p className="text-sm font-medium text-white">
                                Account Security
                            </p>

                            <p className="mt-1 text-xs text-gray-400">
                                Your account is protected.
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-lg border border-[#383838] bg-[#252525] p-4">
                        <div className="rounded-lg bg-purple-500/10 p-3">
                            <UserRound className="text-purple-400" size={20} />
                        </div>

                        <div>
                            <p className="text-sm font-medium text-white">
                                Account Type
                            </p>

                            <p className="mt-1 text-xs text-gray-400">
                                Taskora User
                            </p>
                        </div>
                    </div>

                </div>
            </div>

        </div>
    );
}