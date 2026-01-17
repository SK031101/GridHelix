"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Battery, Sun, Wind, ArrowRight, Zap } from "lucide-react";

export default function RenewablesPage() {
    return (
        <div className="grid gap-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold tracking-tight">Renewable Optimization</h1>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                {/* Solar Mix */}
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-lg font-medium flex items-center gap-2">
                            <Sun className="h-5 w-5 text-yellow-500" /> Solar Generation
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold mb-4">124 MW <span className="text-sm font-normal text-muted-foreground">/ 150 MW Cap</span></div>
                        <Progress value={82} className="h-2 bg-muted/50" />
                        <p className="text-xs text-muted-foreground mt-2">Peaking at 14:00 (Predicted)</p>
                    </CardContent>
                </Card>

                {/* Wind Mix */}
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-lg font-medium flex items-center gap-2">
                            <Wind className="h-5 w-5 text-blue-400" /> Wind Generation
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold mb-4">86 MW <span className="text-sm font-normal text-muted-foreground">/ 200 MW Cap</span></div>
                        <Progress value={43} className="h-2 bg-muted/50" />
                        <p className="text-xs text-muted-foreground mt-2">Low wind velocity detected in Sector 4</p>
                    </CardContent>
                </Card>
            </div>

            {/* Battery Optimization */}
            <Card className="border-primary/20">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Battery className="w-5 h-5 text-green-400" /> Storage Optimization Engine
                    </CardTitle>
                    <CardDescription>AI Recommendations for Battery Dispatch</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg bg-card/50">
                        <div className="space-y-1">
                            <div className="font-semibold flex items-center gap-2">
                                <Zap className="w-4 h-4 text-yellow-400" /> Arbitrage Opportunity
                            </div>
                            <div className="text-sm text-muted-foreground">Store excess solar now, discharge at 19:00 peak.</div>
                        </div>
                        <Button size="sm" className="gap-2">Execute Strategy <ArrowRight className="w-4 h-4" /></Button>
                    </div>
                    <div className="flex items-center justify-between p-4 border rounded-lg bg-card/50">
                        <div className="space-y-1">
                            <div className="font-semibold flex items-center gap-2">
                                <Zap className="w-4 h-4 text-blue-400" /> Frequency Support
                            </div>
                            <div className="text-sm text-muted-foreground">Reserve 5MW for rapid frequency response.</div>
                        </div>
                        <Button size="sm" variant="outline" className="gap-2">Auto-Enable</Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
