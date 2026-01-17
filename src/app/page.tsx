import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Shield, BarChart3, Globe } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground selection:bg-secondary selection:text-secondary-foreground">
      {/* Navbar */}
      <header className="px-6 h-16 flex items-center justify-between border-b border-white/5 bg-background/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-primary text-primary-foreground flex items-center justify-center font-bold">GH</div>
          <span className="font-bold text-lg tracking-tight">GridHelix</span>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <Link href="/product" className="hover:text-primary transition-colors">Product</Link>
          <Link href="/pricing" className="hover:text-primary transition-colors">Subscription</Link>
          <Link href="/dashboard/overview" className="hover:text-primary transition-colors">Demo</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-medium hover:text-primary transition-colors">Login</Link>
          <Button asChild size="sm">
            <Link href="/register">Get Started</Link>
          </Button>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative py-32 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background z-0" />
          <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
            <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-6">
              <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
              v2.0 Optimization Engine Live
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50">
              Intelligence for Critical Infrastructure
            </h1>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Transform passive electrical grids into self-healing, autonomous networks.
              Predict outages, optimize renewables, and reduce costs with AI.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="h-12 px-8 text-base" asChild>
                <Link href="/register">Request Demo</Link>
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-8 text-base gap-2" asChild>
                <Link href="/product">Explore Platform <ArrowRight className="w-4 h-4" /></Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Dashboard Preview (Visual Only) */}
        <section className="container mx-auto pb-20 relative z-10 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
          <div className="rounded-xl border border-white/10 bg-black/40 backdrop-blur shadow-2xl overflow-hidden aspect-[16/9] md:aspect-[21/9] flex items-center justify-center group relative">
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10"></div>
            {/* Placeholder for dashboard screenshot or interactive mock */}
            <div className="text-center space-y-2 opacity-50 group-hover:opacity-100 transition-opacity relative z-20">
              <p className="font-mono text-sm text-primary">LIVE GRID TELEMETRY STREAM</p>
              <div className="grid grid-cols-3 gap-4 w-full max-w-lg mx-auto opacity-30 blur-[1px]">
                <div className="h-32 bg-white/10 rounded"></div>
                <div className="h-32 bg-white/10 rounded"></div>
                <div className="h-32 bg-white/10 rounded"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Value Props / Problem */}
        <section id="platform" className="py-24 px-6 border-t border-white/5 bg-background/50">
          <div className="container mx-auto">
            <div className="grid md:grid-cols-3 gap-12">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-red-500/10 flex items-center justify-center text-red-500">
                  <Zap className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold">Unstable Grids</h3>
                <p className="text-muted-foreground">Legacy infrastructure struggles with variable loads, leading to costly blackouts and congestion.</p>
              </div>
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-yellow-500/10 flex items-center justify-center text-yellow-500">
                  <BarChart3 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold">Renewable Wastage</h3>
                <p className="text-muted-foreground">Up to 30% of solar/wind energy is curtailed due to lack of grid flexibility and storage orchestration.</p>
              </div>
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500">
                  <Shield className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold">Diesel Fallback</h3>
                <p className="text-muted-foreground">Facilities rely on expensive, polluting diesel generators when the grid fails. GridHelix minimizes this.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 px-6 border-t border-white/5 text-center text-sm text-muted-foreground">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <p>© 2026 GridHelix Inc. Built for Critical Infrastructure.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-foreground">Privacy</Link>
            <Link href="#" className="hover:text-foreground">Terms</Link>
            <Link href="#" className="hover:text-foreground">Security</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
