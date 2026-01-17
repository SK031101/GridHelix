"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import Scene from "@/components/3d/Scene";
import Earth from "@/components/3d/Earth";

export default function HeroSection() {
    return (
        <section className="relative w-full h-screen overflow-hidden bg-primary">
            {/* Background 3D Layer */}
            <div className="absolute inset-0 z-0 opacity-80">
                <Scene className="w-full h-full">
                    <Earth />
                </Scene>
            </div>

            {/* Overlay Gradient */}
            <div className="absolute inset-0 z-10 bg-gradient-to-r from-primary/90 via-primary/60 to-transparent pointer-events-none" />

            {/* Content Layer */}
            <div className="relative z-20 container mx-auto px-6 h-full flex items-center">
                <div className="max-w-2xl space-y-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-secondary/30 bg-secondary/5 backdrop-blur-sm mb-6">
                            <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                            <span className="font-mono text-xs text-secondary tracking-widest uppercase">
                                System Nominal
                            </span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-sans font-bold text-white leading-tight">
                            Defying Gravity.
                            <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-blue-500">
                                Redefining Motion.
                            </span>
                        </h1>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-lg md:text-xl text-gray-300 font-light max-w-lg leading-relaxed"
                    >
                        The world's first commercially viable electromagnetic propulsion system.
                        From aerospace to clean energy, we are engineering the impossible.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="flex flex-col sm:flex-row gap-4"
                    >
                        <Link
                            href="/contact"
                            className="group px-8 py-4 bg-white text-primary font-bold hover:bg-secondary hover:text-primary transition-all duration-300 flex items-center justify-center gap-2 rounded-sm"
                        >
                            Request Briefing
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>

                        <Link
                            href="/technology"
                            className="group px-8 py-4 border border-white/20 text-white font-mono text-sm hover:bg-white/5 transition-all duration-300 flex items-center justify-center gap-2 backdrop-blur-sm rounded-sm"
                        >
                            <FileText className="w-4 h-4" />
                            View White Papers
                        </Link>
                    </motion.div>

                    {/* Simulated Data Readout */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 1 }}
                        className="pt-12 grid grid-cols-3 gap-6 font-mono text-xs text-secondary/70 border-t border-white/10"
                    >
                        <div>
                            <span className="block text-white/40 mb-1">FIELD STR</span>
                            42.8 T
                        </div>
                        <div>
                            <span className="block text-white/40 mb-1">EFFICIENCY</span>
                            99.9%
                        </div>
                        <div>
                            <span className="block text-white/40 mb-1">STATUS</span>
                            ACTIVE
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
