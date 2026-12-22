import { Moon, Sun, Monitor, Check } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function SettingsPage() {
    const { theme, toggleTheme } = useTheme();

    const themes = [
        {
            id: "dark",
            name: "Dark Theme",
            description: "Easy on the eyes with a dark interface.",
            icon: Moon,
            background: "bg-[#171717]",
            text: "text-white",
        },
        {
            id: "light",
            name: "Light Theme",
            description: "A clean and bright interface.",
            icon: Sun,
            background: "bg-[#F5F5F5]",
            text: "text-[#171717]",
        },
    ];

    return (
        <main className="min-h-screen space-y-6 p-6 text-white">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold">Settings</h1>
                <p className="mt-1 text-sm text-[#A1A1AA]">
                    Customize your Taskora application experience.
                </p>
            </div>

            {/* Appearance */}
            <section className="max-w-3xl rounded-xl border border-[#383838] bg-[#252525] p-6">
                <div className="mb-6">
                    <div className="flex items-center gap-3">
                        <Monitor size={20} className="text-[#E94B9B]" />
                        <h2 className="text-lg font-semibold">Appearance</h2>
                    </div>

                    <p className="mt-2 text-sm text-[#A1A1AA]">
                        Choose your preferred application theme.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {themes.map((item) => {
                        const Icon = item.icon;
                        const isActive = theme === item.id;

                        return (
                            <button
                                key={item.id}
                                onClick={() => toggleTheme(item.id)}
                                className={`rounded-xl border-2 p-4 text-left transition ${
                                    isActive
                                        ? "border-[#E94B9B]"
                                        : "border-[#383838] hover:border-[#E94B9B]/50"
                                } ${item.background} ${item.text}`}
                            >
                                <div className="flex items-center justify-between">
                                    <Icon size={22} />

                                    {isActive && (
                                        <Check
                                            size={20}
                                            className="text-[#E94B9B]"
                                        />
                                    )}
                                </div>

                                <h3 className="mt-4 font-semibold">
                                    {item.name}
                                </h3>

                                <p className="mt-1 text-sm opacity-70">
                                    {item.description}
                                </p>

                                <span className="mt-4 inline-block rounded-full bg-[#E94B9B]/20 px-3 py-1 text-xs text-[#E94B9B]">
                                    {isActive ? "Active Theme" : "Select Theme"}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </section>
        </main>
    );
}