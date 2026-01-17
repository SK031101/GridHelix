"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bot, Send, Sparkles, User, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { AIService } from "@/lib/ai-service";

type Message = {
    id: string;
    role: "user" | "bot";
    content: string;
    timestamp: Date;
};

export function AISidebar() {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: "1",
            role: "bot",
            content: "System Initialized. I am monitoring real-time grid telemetry. Ask me about load distribution, anomalies, or renewable optimization.",
            timestamp: new Date()
        }
    ]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg: Message = {
            id: Date.now().toString(),
            role: "user",
            content: input,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMsg]);
        setInput("");
        setIsTyping(true);

        // AI Logic
        setTimeout(() => {
            const stats = AIService.getLiveStats();
            const alerts = AIService.getPredictiveAlerts();
            const lowerInput = userMsg.content.toLowerCase();
            let responseText = "";

            if (lowerInput.includes("load")) {
                responseText = `Current System Load: ${stats.totalLoadMW} MW. Load factor is stable at 89%.`;
            } else if (lowerInput.includes("alert") || lowerInput.includes("status")) {
                const critical = alerts.find(a => a.type === "CRITICAL");
                responseText = critical
                    ? `CRITICAL ALERT: ${critical.message}. Probability: ${(critical.probability! * 100).toFixed(0)}%. Immediate intervention required.`
                    : "No active critical alerts. Grid operating within safety margins.";
            } else if (lowerInput.includes("renew") || lowerInput.includes("solar") || lowerInput.includes("wind")) {
                responseText = `Renewable Penetration: ${stats.renewablePenetration}%. Optimization opportunity: Store 15MW excess solar in Section C battery array.`;
            } else {
                responseText = "I can analyze Load, Renewable Status, and Predictive Alerts. Please specify a parameter.";
            }

            const botMsg: Message = {
                id: (Date.now() + 1).toString(),
                role: "bot",
                content: responseText,
                timestamp: new Date()
            };

            setMessages(prev => [...prev, botMsg]);
            setIsTyping(false);
        }, 1200);
    };

    return (
        <div className="flex flex-col h-full border-l bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 w-80 shrink-0">
            <CardHeader className="border-b px-4 py-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-primary" />
                    GridHelix Intelligence
                </CardTitle>
                <CardDescription className="text-xs">Context-Aware Assistant</CardDescription>
            </CardHeader>

            <div className="flex-1 overflow-y-auto p-4 space-y-4" ref={scrollRef}>
                {messages.map((msg) => (
                    <div key={msg.id} className={cn("flex gap-3 text-sm", msg.role === "user" ? "flex-row-reverse" : "")}>
                        <div className={cn(
                            "w-6 h-6 rounded-full flex items-center justify-center shrink-0 border",
                            msg.role === "bot" ? "bg-primary/20 border-primary/30 text-primary" : "bg-muted border-white/10"
                        )}>
                            {msg.role === "bot" ? <Bot className="w-3 h-3" /> : <User className="w-3 h-3" />}
                        </div>
                        <div className={cn(
                            "p-3 rounded-lg max-w-[85%] leading-relaxed",
                            msg.role === "bot" ? "bg-muted/50" : "bg-primary text-primary-foreground"
                        )}>
                            {msg.content}
                        </div>
                    </div>
                ))}
                {isTyping && (
                    <div className="flex gap-3 text-sm">
                        <div className="w-6 h-6 rounded-full bg-primary/20 border border-primary/30 text-primary flex items-center justify-center shrink-0">
                            <Bot className="w-3 h-3" />
                        </div>
                        <div className="p-3 rounded-lg bg-muted/50 flex items-center gap-1">
                            <div className="w-1 h-1 bg-primary/50 rounded-full animate-bounce [animation-delay:-0.3s]" />
                            <div className="w-1 h-1 bg-primary/50 rounded-full animate-bounce [animation-delay:-0.15s]" />
                            <div className="w-1 h-1 bg-primary/50 rounded-full animate-bounce" />
                        </div>
                    </div>
                )}
            </div>

            <div className="p-4 border-t bg-muted/20">
                <form onSubmit={handleSend} className="relative">
                    <Input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask GridHelix..."
                        className="pr-10"
                    />
                    <Button
                        type="submit"
                        size="icon"
                        className="absolute right-0 top-0 h-full w-10 text-muted-foreground hover:text-foreground"
                        variant="ghost"
                        disabled={!input.trim()}
                    >
                        <Send className="w-4 h-4" />
                    </Button>
                </form>
                <div className="text-[10px] text-center text-muted-foreground mt-2 flex items-center justify-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    Connected to Live Grid Stream
                </div>
            </div>
        </div>
    );
}
