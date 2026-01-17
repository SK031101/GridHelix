export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen grid lg:grid-cols-2">
            <div className="hidden lg:flex flex-col justify-between bg-zinc-900 p-10 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-zinc-900 to-zinc-900 z-0" />
                <div className="relative z-10 flex items-center gap-2 font-bold text-xl">
                    <div className="w-8 h-8 rounded bg-white text-black flex items-center justify-center">GH</div>
                    GridHelix
                </div>
                <div className="relative z-10 space-y-4 max-w-lg">
                    <blockquote className="text-2xl font-medium leading-tight">
                        "GridHelix gave us 100% visibility into our renewable assets. We reduced diesel usage by 40% in the first month."
                    </blockquote>
                    <div>
                        <div className="font-semibold">Sarah Chen</div>
                        <div className="text-zinc-400 text-sm">CTO, Apex Infrastructure</div>
                    </div>
                </div>
                <div className="relative z-10 text-sm text-zinc-500">
                    © 2026 GridHelix Inc.
                </div>
            </div>
            <div className="flex items-center justify-center p-8 bg-background">
                {children}
            </div>
        </div>
    );
}
