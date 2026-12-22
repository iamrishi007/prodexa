import { useState, useRef, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
    Menu,
    Search,
    Bell,
    ChevronDown,
    UserRound,
    Settings,
    LogOut,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

const pageTitles = {
    "/dashboard": "Dashboard",
    "/tasks": "My Tasks",
    "/tasks/create": "Create Task",
    "/analytics": "Analytics",
    "/profile": "My Profile",
    "/settings": "Settings",
};

export default function Topbar({ onMenuClick }) {
    const location = useLocation();
    const navigate = useNavigate();

    const { user, logout } = useAuth();

    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const profileRef = useRef(null);

    const pageTitle =
        location.pathname.startsWith("/tasks/") &&
        location.pathname !== "/tasks/create"
            ? "Task Details"
            : pageTitles[location.pathname] || "Taskora";

    const userName = user?.name || "User";
    const userEmail = user?.email || "";

    const initials = userName
        .split(" ")
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    useEffect(() => {
        function handleClickOutside(event) {
            if (
                profileRef.current &&
                !profileRef.current.contains(event.target)
            ) {
                setIsProfileOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const handleNavigation = (path) => {
        setIsProfileOpen(false);
        navigate(path);
    };

    return (
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-[#383838] bg-[#202020] px-4 sm:px-6 lg:px-8">

            {/* Left Section */}
            <div className="flex items-center gap-4">
                <button
                    onClick={onMenuClick}
                    className="rounded-lg p-2 text-gray-400 transition hover:bg-[#303030] hover:text-white md:hidden"
                    aria-label="Open sidebar"
                >
                    <Menu size={23} />
                </button>

                <div>
                    <h1 className="text-lg font-semibold text-white sm:text-xl">
                        {pageTitle}
                    </h1>

                    <p className="hidden text-xs text-gray-500 sm:block">
                        Manage your productivity and stay organized.
                    </p>
                </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-3 sm:gap-5">

                {/* Search */}
                <button
                    className="rounded-xl border border-[#383838] bg-[#252525] p-2.5 text-gray-400 transition hover:border-pink-500/50 hover:text-pink-400"
                    aria-label="Search"
                >
                    <Search size={19} />
                </button>

                {/* Notifications */}
                <button
                    className="relative rounded-xl border border-[#383838] bg-[#252525] p-2.5 text-gray-400 transition hover:text-white"
                    aria-label="Notifications"
                >
                    <Bell size={19} />

                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-pink-500" />
                </button>

                {/* User Profile Dropdown */}
                <div className="relative border-l border-[#383838] pl-3 sm:pl-5" ref={profileRef}>
                    <button
                        onClick={() => setIsProfileOpen((prev) => !prev)}
                        className="flex items-center gap-2 rounded-lg transition hover:opacity-80"
                    >
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-purple-600 text-sm font-bold text-white">
                            {initials}
                        </div>

                        <div className="hidden text-left sm:block">
                            <p className="text-sm font-medium text-white">
                                {userName}
                            </p>

                            <p className="text-xs text-gray-500">
                                {userEmail || "Workspace"}
                            </p>
                        </div>

                        <ChevronDown
                            size={16}
                            className={`hidden text-gray-500 transition sm:block ${
                                isProfileOpen ? "rotate-180" : ""
                            }`}
                        />
                    </button>

                    {/* Dropdown Menu */}
                    {isProfileOpen && (
                        <div className="absolute right-0 top-14 z-50 w-60 overflow-hidden rounded-xl border border-[#383838] bg-[#252525] shadow-xl">

                            <div className="border-b border-[#383838] p-4">
                                <p className="text-sm font-semibold text-white">
                                    {userName}
                                </p>

                                <p className="mt-1 truncate text-xs text-gray-400">
                                    {userEmail}
                                </p>
                            </div>

                            <div className="p-2">
                                <button
                                    onClick={() => handleNavigation("/profile")}
                                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-300 transition hover:bg-[#353535] hover:text-white"
                                >
                                    <UserRound size={17} />
                                    My Profile
                                </button>

                                <button
                                    onClick={() => handleNavigation("/settings")}
                                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-300 transition hover:bg-[#353535] hover:text-white"
                                >
                                    <Settings size={17} />
                                    Settings
                                </button>
                            </div>

                            <div className="border-t border-[#383838] p-2">
                                <button
                                    onClick={handleLogout}
                                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-red-400 transition hover:bg-red-500/10"
                                >
                                    <LogOut size={17} />
                                    Logout
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}