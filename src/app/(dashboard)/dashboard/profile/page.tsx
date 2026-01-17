"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Bell, Shield } from "lucide-react";

export default function ProfilePage() {
    return (
        <div className="grid gap-6 max-w-4xl">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold tracking-tight">User Settings</h1>
            </div>

            {/* Personal Info */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <User className="w-5 h-5 text-primary" /> Profile Information
                    </CardTitle>
                    <CardDescription>Manage your account details.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>First Name</Label>
                            <Input defaultValue="Admin" />
                        </div>
                        <div className="space-y-2">
                            <Label>Last Name</Label>
                            <Input defaultValue="User" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label>Email</Label>
                        <Input defaultValue="admin@gridhelix.io" disabled />
                    </div>
                </CardContent>
                <CardFooter className="justify-end">
                    <Button>Save Changes</Button>
                </CardFooter>
            </Card>

            {/* API Keys */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Shield className="w-5 h-5 text-green-500" /> API Access
                    </CardTitle>
                    <CardDescription>Manage keys for programmatic grid control.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label>Production Key</Label>
                        <div className="flex gap-2">
                            <Input value="gh_live_8392849284928" className="font-mono text-muted-foreground" readOnly />
                            <Button variant="outline">Copy</Button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Notifications */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Bell className="w-5 h-5 text-yellow-500" /> Notification Preferences
                    </CardTitle>
                    <CardDescription>Configure how you receive critical alerts.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                        <span>Critical Alerts (SMS)</span>
                        <div className="h-6 w-10 bg-primary rounded-full relative cursor-pointer">
                            <div className="absolute right-1 top-1 h-4 w-4 bg-white rounded-full"></div>
                        </div>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                        <span>Weekly Reports (Email)</span>
                        <div className="h-6 w-10 bg-primary rounded-full relative cursor-pointer">
                            <div className="absolute right-1 top-1 h-4 w-4 bg-white rounded-full"></div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
