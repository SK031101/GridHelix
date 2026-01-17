"use client";

import { useState, useEffect } from "react";
import { Zap, Activity, Battery, Thermometer } from "lucide-react";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { PowerFlowChart } from "@/components/dashboard/PowerFlowChart";
import { AlertsFeed } from "@/components/dashboard/AlertsFeed";
import { AIService, DEFAULT_STATS } from "@/lib/ai-service";

export default function DashboardOverview() {
    const [stats, setStats] = useState(DEFAULT_STATS);

    useEffect(() => {
        // Hydration fix: Fetch live stats only on client mount
        setStats(AIService.getLiveStats());

        // Optional: Live update every 5s
        const interval = setInterval(() => {
            setStats(AIService.getLiveStats());
        }, 5000);
        return () => clearInterval(interval);
    }, []);


    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold tracking-tight">Overview</h1>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="inline-block w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    Last updated: Just now
                </div>
            </div>

            {/* Stats Row */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <StatsCard
                    title="Total Load"
                    value={`${stats.totalLoadMW} MW`}
                    description="+2.4% from last hour"
                    icon={Zap}
                />
                <StatsCard
                    title="Renewable Penetration"
                    value={`${stats.renewablePenetration.toFixed(1)}%`}
                    description="Solar output peaking"
                    icon={Activity}
                />
                <StatsCard
                    title="Grid Health Score"
                    value={stats.gridHealthScore}
                    description="Optimal condition"
                    icon={Thermometer}
                />
                <StatsCard
                    title="Carbon Intensity"
                    value={`${stats.carbonIntensity}g`}
                    description="CO2/kWh - Low"
                    icon={Battery}
                />
            </div>

            {/* Charts & Alerts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-full">
                <PowerFlowChart />
                <AlertsFeed />
            </div>
        </div>
    );
}
