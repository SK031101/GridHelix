"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileText } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"; // Assuming table installed

const REPORTS = [
    { id: "REP-2026-001", name: "Weekly Reliability Audit", date: "Jan 18, 2026", type: "PDF", size: "2.4 MB" },
    { id: "REP-2026-002", name: "Grid Congestion Analysis", date: "Jan 15, 2026", type: "CSV", size: "12 KB" },
    { id: "REP-2026-003", name: "Renewable Curtailment Log", date: "Jan 10, 2026", type: "PDF", size: "1.1 MB" },
    { id: "REP-2026-004", name: "Quarterly Emissions Report", date: "Jan 01, 2026", type: "PDF", size: "4.5 MB" },
    { id: "REP-2025-056", name: "Incident Report: Zone B SAG", date: "Dec 28, 2025", type: "PDF", size: "0.8 MB" },
];

export default function ReportsPage() {
    return (
        <div className="grid gap-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold tracking-tight">Reports & Analytics</h1>
                <Button variant="outline" className="gap-2">
                    <Download className="w-4 h-4" /> Export All
                </Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Generated Reports</CardTitle>
                    <CardDescription>Automated reliability and efficiency logs.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Report Name</TableHead>
                                <TableHead>Date Generated</TableHead>
                                <TableHead>Format</TableHead>
                                <TableHead className="text-right">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {REPORTS.map((report) => (
                                <TableRow key={report.id}>
                                    <TableCell className="font-medium flex items-center gap-2">
                                        <FileText className="w-4 h-4 text-muted-foreground" />
                                        {report.name}
                                    </TableCell>
                                    <TableCell>{report.date}</TableCell>
                                    <TableCell>{report.type}</TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="sm">Download</Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
