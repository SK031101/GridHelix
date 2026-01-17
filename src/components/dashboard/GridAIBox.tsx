"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Bot, X, Send, User, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { AIService } from "@/lib/ai-service";

type Message = {
    id: string;
    role: "user" | "bot";
    content: string;
    timestamp: Date;
};

export function GridAIBox() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            id: "1",
            role: "bot",
            content: "Hello. I am the GridHelix AI assistant. I can analyze real-time telemetry or run diagnostics. How can I help?",
            timestamp: new Date()
        }
    ]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        if (isOpen) scrollToBottom();
    }, [messages, isOpen]);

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

        // AI Logic Simulation
        setTimeout(() => {
            let responseText = "I'm analyzing the grid parameters...";
            const stats = AIService.getLiveStats();
            const alerts = AIService.getPredictiveAlerts();

            const lowerInput = userMsg.content.toLowerCase();

            if (lowerInput.includes("load") || lowerInput.includes("demand")) {
                responseText = `Current total load is ${stats.totalLoadMW} MW, which is stable.`;
            } else if (lowerInput.includes("health") || lowerInput.includes("status")) {
                responseText = `Grid Health Score is ${stats.gridHealthScore}/100. All critical systems function within nominal parameters.`;
            } else if (lowerInput.includes("alert") || lowerInput.includes("fail") || lowerInput.includes("problem")) {
                const criticalAlert = alerts.find(a => a.type === "CRITICAL");
                if (criticalAlert) {
                    responseText = `Attention: ${criticalAlert.message} (${(criticalAlert.probability! * 100).toFixed(0)}% probability). Recommended action: Isolate Zone B.`;
                } else {
                    responseText = "No critical alerts detected at this moment.";
                }
            } else if (lowerInput.includes("hello") || lowerInput.includes("hi")) {
                responseText = "Greetings, Operator. Ready for commands.";
            } else {
                responseText = "I can access real-time grid telemetry. Try asking about 'load', 'health', or 'alerts'.";
            }

            const botMsg: Message = {
                id: (Date.now() + 1).toString(),
                role: "bot",
                content: responseText,
                timestamp: new Date()
            };

            setMessages(prev => [...prev, botMsg]);
            setIsTyping(false);
        }, 1000);
    };

    return (
        <div className="fixed bottom-4 right-4 z-50">
            {!isOpen && (
                <Button
                    onClick={() => setIsOpen(true)}
                    className="rounded-full w-14 h-14 shadow-lg bg-primary hover:bg-primary/90 transition-all duration-300 hover:scale-110"
                >
                    <Bot className="w-8 h-8" />
                </Button>
            )}

            {isOpen && (
                <Card className="w-[350px] md:w-[400px] h-[500px] flex flex-col shadow-2xl animate-in slide-in-from-bottom-10 fade-in duration-300 border-primary/20 bg-background/95 backdrop-blur">
                    <CardHeader className="flex flex-row items-center justify-between py-3 px-4 border-b">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                            <CardTitle className="text-sm">GridHelix AI</CardTitle>
                        </div>
                        <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="h-8 w-8">
                            <ChevronUp className="w-4 h-4 rotate-180" />
                        </Button>
                    </CardHeader>

                    <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={cn(
                                    "flex gap-3 max-w-[85%]",
                                    msg.role === "user" ? "ml-auto flex-row-reverse" : ""
                                )}
                            >
                                <div
                                    className={cn(
                                        "w-8 h-8 rounded-full flex items-center justify-center shrink-0 border",
                                        msg.role === "bot" ? "bg-primary/10 border-primary/20 text-primary" : "bg-muted border-white/10"
                                    )}
                                >
                                    {msg.role === "bot" ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                                </div>
                                <div
                                    className={cn(
                                        "p-3 rounded-lg text-sm leading-relaxed",
                                        msg.role === "bot" ? "bg-muted/50 border border-white/5" : "bg-primary text-primary-foreground"
                                    )}
                                >
                                    {msg.content}
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div className="flex gap-3 max-w-[85%]">
                                <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0">
                                    <Bot className="w-4 h-4" />
                                </div>
                                <div className="p-3 rounded-lg bg-muted/50 border border-white/5 flex gap-1 items-center">
                                    <div className="w-1.5 h-1.5 bg-primary/50 rounded-full animate-bounce [animation-delay:-0.3s]" />
                                    <div className="w-1.5 h-1.5 bg-primary/50 rounded-full animate-bounce [animation-delay:-0.15s]" />
                                    <div className="w-1.5 h-1.5 bg-primary/50 rounded-full animate-bounce" />
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </CardContent>

                    <CardFooter className="p-3 border-t">
                        <form onSubmit={handleSend} className="flex gap-2 w-full">
                            <Input
                                placeholder="Ask grid diagnostic..."
                                className="flex-1 bg-muted/50"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                            />
                            <Button type="submit" size="icon" disabled={!input.trim() || isTyping}>
                                <Send className="w-4 h-4" />
                            </Button>
                        </form>
                    </CardFooter>
                </Card>
            )}
        </div>
    );
}
