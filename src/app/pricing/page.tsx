import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function PricingPage() {
    return (
        <div className="flex flex-col min-h-screen bg-background text-foreground animate-in fade-in duration-500">
            <header className="px-6 h-16 flex items-center justify-between border-b border-white/5 bg-background/50 backdrop-blur-md sticky top-0 z-50">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="w-8 h-8 rounded bg-primary text-primary-foreground flex items-center justify-center font-bold">GH</div>
                    <span className="font-bold text-lg tracking-tight">GridHelix</span>
                </Link>
                <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
                    <Link href="/product" className="hover:text-primary transition-colors">Platform</Link>
                    <Link href="/pricing" className="text-primary transition-colors">Pricing</Link>
                </nav>
                <div className="flex items-center gap-4">
                    <Link href="/login" className="text-sm font-medium hover:text-primary transition-colors">Login</Link>
                    <Button asChild size="sm">
                        <Link href="/register">Get Started</Link>
                    </Button>
                </div>
            </header>

            <main className="flex-1 container mx-auto px-6 py-20">
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                    <h1 className="text-4xl font-bold">Simple, Transparent Pricing</h1>
                    <p className="text-xl text-muted-foreground">Choose the plan that fits your infrastructure scale.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {/* Tier 1 */}
                    <Card className="flex flex-col border-white/10 bg-card/50 backdrop-blur hover:border-primary/50 transition-colors">
                        <CardHeader>
                            <CardTitle className="text-2xl">Industrial</CardTitle>
                            <CardDescription>For factories and data centers.</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-1 space-y-6">
                            <div className="flex items-baseline gap-1">
                                <span className="text-4xl font-bold">$2,500</span>
                                <span className="text-muted-foreground">/mo</span>
                            </div>
                            <ul className="space-y-3 text-sm text-muted-foreground">
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> Single Site Monitoring</li>
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> Real-time Analytics (1 min)</li>
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> Basic AI Alerts</li>
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> 5 User Accounts</li>
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button className="w-full" variant="outline" asChild>
                                <Link href="/register?plan=industrial">Start Trial</Link>
                            </Button>
                        </CardFooter>
                    </Card>

                    {/* Tier 2 */}
                    <Card className="flex flex-col border-primary shadow-2xl bg-card relative transform md:-translate-y-4">
                        <div className="absolute -top-4 left-0 right-0 flex justify-center">
                            <span className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Most Popular</span>
                        </div>
                        <CardHeader>
                            <CardTitle className="text-2xl">Utility</CardTitle>
                            <CardDescription>For regional distribution grids.</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-1 space-y-6">
                            <div className="flex items-baseline gap-1">
                                <span className="text-4xl font-bold">$8,000</span>
                                <span className="text-muted-foreground">/mo</span>
                            </div>
                            <ul className="space-y-3 text-sm text-muted-foreground">
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> Up to 10 Sites / Zones</li>
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> Sub-second Telemetry</li>
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> Advanced Predictive AI</li>
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> Dedicated Support Engineer</li>
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> API Access</li>
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button className="w-full" size="lg" asChild>
                                <Link href="/register?plan=utility">Select Plan</Link>
                            </Button>
                        </CardFooter>
                    </Card>

                    {/* Tier 3 */}
                    <Card className="flex flex-col border-white/10 bg-card/50 backdrop-blur hover:border-primary/50 transition-colors">
                        <CardHeader>
                            <CardTitle className="text-2xl">National</CardTitle>
                            <CardDescription>For TSOs and national providers.</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-1 space-y-6">
                            <div className="flex items-baseline gap-1">
                                <span className="text-4xl font-bold">Custom</span>
                            </div>
                            <ul className="space-y-3 text-sm text-muted-foreground">
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> Unlimited Scale</li>
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> On-Premise Deployment Option</li>
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> Custom ML Model Training</li>
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> 24/7 War Room Support</li>
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button className="w-full" variant="outline" asChild>
                                <Link href="/contact">Contact Sales</Link>
                            </Button>
                        </CardFooter>
                    </Card>
                </div>
            </main>
        </div>
    );
}
