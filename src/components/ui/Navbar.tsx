"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Atom } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
    { href: "/technology", label: "Technology" },
    { href: "/applications", label: "Applications" },
    { href: "/company", label: "Company" },
    { href: "/investors", label: "Investors" },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
                isScrolled
                    ? "bg-primary/80 backdrop-blur-md border-white/10 py-4"
                    : "bg-transparent py-6"
            )}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="relative w-8 h-8 flex items-center justify-center">
                        <Atom className="w-full h-full text-secondary animate-pulse-slow" />
                    </div>
                    <div className="flex flex-col">
                        <span className="font-sans font-bold text-xl tracking-wider text-white">
                            GRAVITON
                        </span>
                        <span className="font-mono text-[10px] tracking-[0.2em] text-secondary uppercase">
                            Dynamics
                        </span>
                    </div>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            className="text-sm font-mono text-gray-300 hover:text-secondary transition-colors uppercase tracking-widest hover:glow"
                        >
                            {link.label}
                        </Link>
                    ))}

                    <Link
                        href="/contact"
                        className="px-6 py-2 border border-secondary/50 text-secondary font-mono text-xs uppercase tracking-widest hover:bg-secondary/10 transition-colors"
                    >
                        Access Portal
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="absolute top-full left-0 right-0 bg-primary/95 backdrop-blur-xl border-b border-white/10 py-8 px-6 md:hidden flex flex-col gap-6">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            className="text-lg font-sans text-white hover:text-secondary"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <Link
                        href="/contact"
                        className="w-full text-center py-3 bg-secondary/10 border border-secondary text-secondary font-mono uppercase tracking-widest"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        Access Portal
                    </Link>
                </div>
            )}
        </nav>
    );
}
