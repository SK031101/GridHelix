"use client";

import { AlertTriangle, AlertCircle, Info, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { AIService } from "@/lib/ai-service";
import { cn } from "@/lib/utils";

const ALERTS = AIService.getPredictiveAlerts();

export function AlertsFeed() {
    return (
        <Card className="col-span-4 lg:col-span-1 h-full">
            <CardHeader>
                <CardTitle>AI Insights & Alerts</CardTitle>
                <CardDescription>Predictive anomalies detected</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {ALERTS.map((alert) => (
                    <div
                        key={alert.id}
                        className={cn(
                            "flex items-start gap-3 rounded-lg border p-3 text-sm transition-all hover:bg-muted/50",
                            alert.type === "CRITICAL" ? "border-red-500/30 bg-red-500/10" :
                                alert.type === "WARNING" ? "border-yellow-500/30 bg-yellow-500/10" :
                                    "border-blue-500/30 bg-blue-500/10"
                        )}
                    >
                        {alert.type === "CRITICAL" ? <AlertTriangle className="mt-0.5 h-4 w-4 text-red-500" /> :
                            alert.type === "WARNING" ? <AlertCircle className="mt-0.5 h-4 w-4 text-yellow-500" /> :
                                <Info className="mt-0.5 h-4 w-4 text-blue-500" />
                        }
                        <div className="flex-1 space-y-1">
                            <p className="font-medium leading-none">
                                {alert.message}
                            </p>
                            <div className="flex justify-between text-xs text-muted-foreground">
                                <span>{alert.zone}</span>
                                {alert.probability &&
                                    <span className={cn(
                                        alert.probability > 0.8 ? "text-red-400 font-bold" : "text-yellow-400"
                                    )}>
                                        {(alert.probability * 100).toFixed(0)}% Prob.
                                    </span>
                                }
                            </div>
                        </div>
                    </div>
                ))}

                <div className="flex items-center gap-2 rounded-lg border border-green-500/20 bg-green-500/5 p-3 text-sm text-green-400">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Grid Frequency Stable (60.01 Hz)</span>
                </div>
            </CardContent>
        </Card>
    );
}
