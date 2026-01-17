"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlayCircle, RotateCcw } from "lucide-react";

export default function DigitalTwinPage() {
    const [loadMultiplier, setLoadMultiplier] = useState(1.0);
    const [temperature, setTemperature] = useState(25); // Celsius
    const [simulationResult, setSimulationResult] = useState<string | null>(null);

    const runSimulation = () => {
        // Deterministic mock logic
        if (loadMultiplier > 1.5 || temperature > 40) {
            setSimulationResult("CRITICAL FAILURE: Transformer overheat in Zone B. Cascade failure probable.");
        } else if (loadMultiplier > 1.2 || temperature > 35) {
            setSimulationResult("WARNING: Voltage sag predicted in Zone A within 2 hours.");
        } else {
            setSimulationResult("NOMINAL: Grid stable under these parameters.");
        }
    };

    return (
        <div className="grid gap-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold tracking-tight">Digital Twin Simulation</h1>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Controls */}
                <Card className="lg:col-span-1">
                    <CardHeader>
                        <CardTitle>Scenario Parameters</CardTitle>
                        <CardDescription>Adjust variables to stress-test the grid.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-8">
                        <div className="space-y-4">
                            <div className="flex justify-between">
                                <label className="text-sm font-medium">Load Multiplier</label>
                                <span className="text-sm text-muted-foreground">{loadMultiplier}x</span>
                            </div>
                            <input
                                type="range"
                                min="0.5"
                                max="2.0"
                                step="0.1"
                                className="w-full h-2 bg-secondary/20 rounded-lg appearance-none cursor-pointer accent-primary"
                                value={loadMultiplier}
                                onChange={(e) => setLoadMultiplier(parseFloat(e.target.value))}
                            />
                        </div>

                        <div className="space-y-4">
                            <div className="flex justify-between">
                                <label className="text-sm font-medium">Ambient Temperature (°C)</label>
                                <span className="text-sm text-muted-foreground">{temperature}°C</span>
                            </div>
                            <input
                                type="range"
                                min="-10"
                                max="50"
                                step="1"
                                className="w-full h-2 bg-secondary/20 rounded-lg appearance-none cursor-pointer accent-primary"
                                value={temperature}
                                onChange={(e) => setTemperature(parseFloat(e.target.value))}
                            />
                        </div>

                        <div className="pt-4 flex gap-4">
                            <Button className="flex-1 gap-2" onClick={runSimulation}>
                                <PlayCircle className="w-4 h-4" /> Run Sim
                            </Button>
                            <Button variant="outline" size="icon" onClick={() => { setLoadMultiplier(1.0); setTemperature(25); setSimulationResult(null); }}>
                                <RotateCcw className="w-4 h-4" />
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Visualization / Output */}
                <Card className="lg:col-span-2 flex flex-col">
                    <CardHeader>
                        <CardTitle>Simulation Output</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1 bg-black/20 m-6 rounded-xl border border-white/5 flex items-center justify-center relative overflow-hidden min-h-[300px]">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/10 to-transparent opacity-50" />

                        {simulationResult ? (
                            <div className="text-center space-y-4 relative z-10 p-6 animate-in zoom-in-50 duration-300">
                                <div className={`text-2xl font-bold ${simulationResult.includes("CRITICAL") ? "text-red-500" : simulationResult.includes("WARNING") ? "text-yellow-500" : "text-green-500"}`}>
                                    {simulationResult.split(":")[0]}
                                </div>
                                <p className="text-muted-foreground text-lg">
                                    {simulationResult.split(":")[1]}
                                </p>
                            </div>
                        ) : (
                            <div className="text-muted-foreground text-sm">
                                Adjust parameters and run simulation to see predicted outcomes.
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
