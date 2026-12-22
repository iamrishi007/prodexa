import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Tooltip,
    Legend,
} from "recharts";

const COLORS = ["#FBBF24", "#60A5FA", "#65C18C"];

export default function TaskStatusChart({ tasks = [] }) {
    const chartData = [
        {
            name: "Pending",
            value: tasks.filter((task) => task.status === "pending").length,
        },
        {
            name: "In Progress",
            value: tasks.filter((task) => task.status === "in_progress").length,
        },
        {
            name: "Completed",
            value: tasks.filter((task) => task.status === "completed").length,
        },
    ];

    return (
        <div className="rounded-2xl border border-[#383838] bg-[#252525] p-5">
            <h2 className="text-lg font-semibold text-white">
                Task Status
            </h2>

            <p className="mt-1 text-sm text-gray-400">
                Distribution of your tasks
            </p>

            {tasks.length === 0 ? (
                <p className="py-16 text-center text-sm text-gray-500">
                    No task data available.
                </p>
            ) : (
                <div className="mt-5 h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={chartData}
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="45%"
                                outerRadius={85}
                                innerRadius={55}
                                paddingAngle={4}
                            >
                                {chartData.map((entry, index) => (
                                    <Cell
                                        key={entry.name}
                                        fill={COLORS[index]}
                                    />
                                ))}
                            </Pie>

                            <Tooltip
                                contentStyle={{
                                    backgroundColor: "#202020",
                                    border: "1px solid #383838",
                                    borderRadius: "10px",
                                    color: "#fff",
                                }}
                            />

                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            )}
        </div>
    );
}