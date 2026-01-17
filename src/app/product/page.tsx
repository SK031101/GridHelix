import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Cpu, Network, ShieldCheck, Zap } from "lucide-react";

export default function ProductPage() {
    return (
        <div className="flex flex-col min-h-screen bg-background text-foreground animate-in fade-in duration-500">
            {/* Navbar Reused (Ideally componentized, but repeating for speed in prototype) */}
            <header className="px-6 h-16 flex items-center justify-between border-b border-white/5 bg-background/50 backdrop-blur-md sticky top-0 z-50">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="w-8 h-8 rounded bg-primary text-primary-foreground flex items-center justify-center font-bold">GH</div>
                    <span className="font-bold text-lg tracking-tight">GridHelix</span>
                </Link>
                <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
                    <Link href="/product" className="text-primary transition-colors">Platform</Link>
                    <Link href="/pricing" className="hover:text-primary transition-colors">Pricing</Link>
                </nav>
                <div className="flex items-center gap-4">
                    <Link href="/login" className="text-sm font-medium hover:text-primary transition-colors">Login</Link>
                    <Button asChild size="sm" className="gap-2">
                        <Link href="/register">Get Started <ArrowRight className="w-4 h-4" /></Link>
                    </Button>
                </div>
            </header>

            <main className="flex-1 container mx-auto px-6 py-16">
                <div className="max-w-3xl mx-auto text-center mb-24">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">The GridHelix Engine</h1>
                    <p className="text-xl text-muted-foreground">
                        Our platform connects directly to SCADA systems and IoT sensors to create a real-time digital twin of your energy infrastructure.
                    </p>
                </div>

                {/* Feature 1 */}
                <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
                    <div className="order-2 md:order-1 space-y-6">
                        <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500">
                            <Network className="w-6 h-6" />
                        </div>
                        <h2 className="text-3xl font-bold">Real-Time Digital Twin</h2>
                        <p className="text-muted-foreground text-lg leading-relaxed">
                            GridHelix ingests millions of data points per second to create a physics-accurate simulation of your grid. This allows us to predict failures hours before they happen.
                        </p>
                        <ul className="space-y-3 text-muted-foreground border-l-2 border-primary/20 pl-4">
                            <li>• Sub-second telemetry ingestion</li>
                            <li>• Physics-based load flow analysis</li>
                            <li>• N-1 contingency simulation</li>
                        </ul>
                    </div>
                    <div className="order-1 md:order-2 bg-muted/30 rounded-2xl border border-white/10 h-[400px] flex items-center justify-center relative overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5"></div>
                        {/* Visual Placeholder */}
                        <div className="w-3/4 h-3/4 bg-background/50 backdrop-blur rounded-xl border border-white/5 flex items-center justify-center">
                            <span className="font-mono text-xs text-muted-foreground">[ 3D GRID TOPOLOGY RENDER ]</span>
                        </div>
                    </div>
                </div>

                {/* Feature 2 */}
                <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
                    <div className="bg-muted/30 rounded-2xl border border-white/10 h-[400px] flex items-center justify-center relative overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-bl from-green-500/5 to-emerald-500/5"></div>
                        {/* Visual Placeholder */}
                        <div className="w-3/4 h-3/4 bg-background/50 backdrop-blur rounded-xl border border-white/5 flex items-center justify-center">
                            <span className="font-mono text-xs text-muted-foreground">[ AI OPTIMIZATION GRAPH ]</span>
                        </div>
                    </div>
                    <div className="space-y-6">
                        <div className="w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center text-green-500">
                            <Cpu className="w-6 h-6" />
                        </div>
                        <h2 className="text-3xl font-bold">Autonomous Optimization</h2>
                        <p className="text-muted-foreground text-lg leading-relaxed">
                            Our AI doesn't just watch; it acts. GridHelix can automatically re-route power, dispatch battery storage, and curtail non-critical loads to prevent blackouts.
                        </p>
                        <ul className="space-y-3 text-muted-foreground border-l-2 border-primary/20 pl-4">
                            <li>• Dynamic load balancing</li>
                            <li>• Battery lifecycle preservation</li>
                            <li>• Renewable integration maximization</li>
                        </ul>
                    </div>
                </div>

                {/* Feature 3 */}
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div className="order-2 md:order-1 space-y-6">
                        <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-500">
                            <ShieldCheck className="w-6 h-6" />
                        </div>
                        <h2 className="text-3xl font-bold">Enterprise Security</h2>
                        <p className="text-muted-foreground text-lg leading-relaxed">
                            Built for critical infrastructure. We use air-gapped architecture principles and end-to-end encryption to ensure your grid data never leaves secure tunnels.
                        </p>
                        <ul className="space-y-3 text-muted-foreground border-l-2 border-primary/20 pl-4">
                            <li>• SOC 2 Type II Compliant</li>
                            <li>• AES-256 Data Encryption</li>
                            <li>• Role-Based Access Control (RBAC)</li>
                        </ul>
                    </div>
                    <div className="order-1 md:order-2 bg-muted/30 rounded-2xl border border-white/10 h-[400px] flex items-center justify-center relative overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/5 to-pink-500/5"></div>
                        {/* Visual Placeholder */}
                        <div className="w-3/4 h-3/4 bg-background/50 backdrop-blur rounded-xl border border-white/5 flex items-center justify-center">
                            <span className="font-mono text-xs text-muted-foreground">[ SECURITY ARCHITECTURE DIAGRAM ]</span>
                        </div>
                    </div>
                </div>
            </main>

            <section className="bg-muted/20 border-t border-white/5 py-24 px-6 text-center">
                <div className="container mx-auto max-w-2xl space-y-6">
                    <h2 className="text-3xl font-bold">Ready to modernize your infrastructure?</h2>
                    <p className="text-muted-foreground">Join the utilities and data centers already using GridHelix.</p>
                    <Button size="lg" className="h-12 px-8">View Pricing</Button>
                </div>
            </section>
        </div>
    );
}
