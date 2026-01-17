"use client";

import { Area, AreaChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const data = [
    { time: "00:00", load: 320, renewable: 140 },
    { time: "03:00", load: 280, renewable: 120 },
    { time: "06:00", load: 350, renewable: 180 },
    { time: "09:00", load: 480, renewable: 320 },
    { time: "12:00", load: 550, renewable: 450 },
    { time: "15:00", load: 520, renewable: 410 },
    { time: "18:00", load: 490, renewable: 200 },
    { time: "21:00", load: 420, renewable: 150 },
    { time: "23:59", load: 350, renewable: 130 },
];

export function PowerFlowChart() {
    return (
        <Card className="col-span-4 lg:col-span-3">
            <CardHeader>
                <CardTitle>Power Flow vs Renewable Generation</CardTitle>
            </CardHeader>
            <CardContent className="pl-2">
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data}>
                            <defs>
                                <linearGradient id="colorLoad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="colorRenewable" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <XAxis
                                dataKey="time"
                                stroke="#888888"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                            />
                            <YAxis
                                stroke="#888888"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                                tickFormatter={(value) => `${value}MW`}
                            />
                            <Tooltip
                                contentStyle={{ backgroundColor: "#1f2937", borderColor: "#374151" }}
                                itemStyle={{ color: "#f3f4f6" }}
                            />
                            <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                            <Area
                                type="monotone"
                                dataKey="load"
                                name="Total Load"
                                stroke="#3b82f6"
                                strokeWidth={2}
                                fillOpacity={1}
                                fill="url(#colorLoad)"
                            />
                            <Area
                                type="monotone"
                                dataKey="renewable"
                                name="Renewable Output"
                                stroke="#10b981"
                                strokeWidth={2}
                                fillOpacity={1}
                                fill="url(#colorRenewable)"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
