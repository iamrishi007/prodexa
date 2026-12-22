import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

export default function PriorityChart({ tasks = [] }) {
    const chartData = [
        {
            name: "Low",
            tasks: tasks.filter((task) => task.priority === "low").length,
        },
        {
            name: "Medium",
            tasks: tasks.filter((task) => task.priority === "medium").length,
        },
        {
            name: "High",
            tasks: tasks.filter((task) => task.priority === "high").length,
        },
    ];

    return (
        <div className="rounded-2xl border border-[#383838] bg-[#252525] p-5">
            <h2 className="text-lg font-semibold text-white">
                Task Priority
            </h2>

            <p className="mt-1 text-sm text-gray-400">
                Tasks grouped by priority
            </p>

            {tasks.length === 0 ? (
                <p className="py-16 text-center text-sm text-gray-500">
                    No task data available.
                </p>
            ) : (
                <div className="mt-5 h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                            data={chartData}
                            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                        >
                            <CartesianGrid
                                strokeDasharray="3 3"
                                stroke="#383838"
                            />

                            <XAxis
                                dataKey="name"
                                stroke="#A1A1AA"
                            />

                            <YAxis
                                allowDecimals={false}
                                stroke="#A1A1AA"
                            />

                            <Tooltip
                                contentStyle={{
                                    backgroundColor: "#202020",
                                    border: "1px solid #383838",
                                    borderRadius: "10px",
                                    color: "#fff",
                                }}
                            />

                            <Bar
                                dataKey="tasks"
                                fill="#E94B9B"
                                radius={[6, 6, 0, 0]}
                                barSize={45}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            )}
        </div>
    );
}