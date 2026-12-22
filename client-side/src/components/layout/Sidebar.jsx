import { NavLink, useNavigate } from "react-router-dom";
import {
    LayoutDashboard,
    ListTodo,
    BarChart3,
    UserRound,
    Settings,
    LogOut,
    CheckSquare,
    X,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

const navigation = [
    {
        name: "Dashboard",
        path: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        name: "My Tasks",
        path: "/tasks",
        icon: ListTodo,
    },
    {
        name: "Analytics",
        path: "/analytics",
        icon: BarChart3,
    },
    {
        name: "Profile",
        path: "/profile",
        icon: UserRound,
    },
    {
        name: "Settings",
        path: "/settings",
        icon: Settings,
    },
];

export default function Sidebar({ isOpen, onClose }) {
    const navigate = useNavigate();
    const { logout } = useAuth();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <>
            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    onClick={onClose}
                    className="fixed inset-0 z-40 bg-black/60 md:hidden"
                />
            )}

            <aside
                className={`fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-[#383838] bg-[#202020] transition-transform duration-300
                ${isOpen ? "translate-x-0" : "-translate-x-full"}
                md:translate-x-0`}
            >
                {/* Logo */}
                <div className="flex h-20 items-center justify-between border-b border-[#383838] px-6">
                    <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-gradient-to-br from-pink-500 to-purple-600 p-2">
                            <CheckSquare size={23} className="text-white" />
                        </div>

                        <div>
                            <h1 className="text-xl font-bold text-white">
                                Prodexa
                            </h1>
                            <p className="text-xs text-gray-500">
                                Plan. Track. Achieve.
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-white md:hidden"
                    >
                        <X size={22} />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 space-y-2 px-4 py-6">
                    <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                        Workspace
                    </p>

                    {navigation.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                onClick={onClose}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all
                                    ${
                                        isActive
                                            ? "bg-gradient-to-r from-pink-500/20 to-purple-500/20 text-pink-400"
                                            : "text-gray-400 hover:bg-[#2B2B2B] hover:text-white"
                                    }`
                                }
                            >
                                <Icon size={20} />
                                <span>{item.name}</span>
                            </NavLink>
                        );
                    })}
                </nav>

                {/* Bottom Section */}
                <div className="border-t border-[#383838] p-4">
                    <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-400 transition hover:bg-red-500/10"
                    >
                        <LogOut size={20} />
                        <span>Logout</span>
                    </button>

                    <p className="mt-4 text-center text-xs text-gray-600">
                        Prodexa © 2026
                    </p>
                </div>
            </aside>
        </>
    );
}