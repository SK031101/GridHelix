"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";

import { useState, useEffect } from "react";

// Mock Zones Generator
const generateZones = () => Array.from({ length: 16 }).map((_, i) => ({
    id: `Zone ${String.fromCharCode(65 + i)}`,
    load: Math.floor(Math.random() * 100), // 0-100% load
    status: Math.random() > 0.9 ? "CRITICAL" : Math.random() > 0.7 ? "WARNING" : "NORMAL"
}));

export default function LiveGridPage() {
    const [zones, setZones] = useState<any[]>([]);

    useEffect(() => {
        setZones(generateZones());
        const interval = setInterval(() => setZones(generateZones()), 3000); // Live update
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="grid gap-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold tracking-tight">Live Grid Intelligence</h1>
            </div>

            <Card className="col-span-1">
                <CardHeader>
                    <CardTitle>Regional Congestion Heatmap</CardTitle>
                    <CardDescription>Real-time node status monitoring</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-4 gap-4 aspect-video">
                        {zones.map((zone) => (
                            <div
                                key={zone.id}
                                className={cn(
                                    "rounded-md border p-4 flex flex-col justify-between transition-all hover:scale-[1.02] cursor-pointer",
                                    zone.status === "CRITICAL" ? "bg-red-500/20 border-red-500/50 hover:bg-red-500/30" :
                                        zone.status === "WARNING" ? "bg-yellow-500/20 border-yellow-500/50 hover:bg-yellow-500/30" :
                                            "bg-green-500/10 border-green-900/50 hover:bg-green-500/20"
                                )}
                            >
                                <span className="font-bold text-sm tracking-widest opacity-70">{zone.id}</span>
                                <div className="space-y-1">
                                    <div className="text-2xl font-bold">{zone.load}%</div>
                                    <div className="text-xs uppercase tracking-wider opacity-60">Load</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
