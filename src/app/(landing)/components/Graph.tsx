"use client";
import React from "react";
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";
const data = [
    { name: "Jan", wpm: 45, accuracy: 92 },
    { name: "Feb", wpm: 52, accuracy: 94 },
    { name: "Mar", wpm: 60, accuracy: 95 },
    { name: "Apr", wpm: 65, accuracy: 93 },
    { name: "May", wpm: 72, accuracy: 96 },
    { name: "Jun", wpm: 78, accuracy: 97 },
];
export default function Graph() {
    return (
        <Card className="bg-slate-950 border-gray-800 shadow-2xl shadow-indigo-500/10">
            <CardHeader>
                <CardTitle className="text-white">Your Progress: WPM</CardTitle>
                <CardDescription className="text-gray-400">
                    Last 6 Months
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="w-full h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart
                            data={data}
                            margin={{
                                top: 5,
                                right: 20,
                                left: -10,
                                bottom: 5,
                            }}>
                            <CartesianGrid
                                strokeDasharray="3 3"
                                stroke="rgba(255, 255, 255, 0.1)"
                            />
                            <XAxis dataKey="name" stroke="#6b7280" />
                            <YAxis stroke="#6b7280" />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: "#030712",
                                    borderColor: "#1f2937",
                                    color: "#f9fafb",
                                }}
                            />
                            <Legend
                                wrapperStyle={{
                                    color: "#f9fafb",
                                }}
                            />
                            <Line
                                type="monotone"
                                dataKey="wpm"
                                stroke="#818cf8"
                                strokeWidth={2}
                                activeDot={{ r: 8 }}
                            />
                            <Line
                                type="monotone"
                                dataKey="accuracy"
                                stroke="#34d399"
                                strokeWidth={2}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
