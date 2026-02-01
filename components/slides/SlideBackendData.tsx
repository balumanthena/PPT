"use client";

import { Slide } from "@/components/ui/Slide";
import { Cpu, Database } from "lucide-react";
import { motion } from "framer-motion";

export function SlideBackendData() {
    return (
        <Slide className="justify-start pt-8 md:pt-12">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-12 md:mb-16 text-center tracking-tighter w-full shrink-0 relative z-20 bg-white/50 backdrop-blur-sm py-2 rounded-xl">
                Backend Architecture & Data Storage
            </h2>

            <div className="flex-1 flex flex-col md:flex-row items-stretch justify-center gap-6 md:gap-12 w-full max-w-6xl px-4 min-h-0 pt-4 relative z-10">

                {/* Logic - Vercel */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="flex-1 bg-white p-8 rounded-3xl border-2 border-slate-900 shadow-xl flex flex-col items-center text-center"
                >
                    <div className="w-20 h-20 rounded-full bg-slate-900 flex items-center justify-center mb-6 text-white">
                        <Cpu className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">Vercel: The Engine</h3>
                    <p className="text-slate-500 font-medium mb-4">Where the logic runs.</p>
                    <p className="text-slate-600 text-lg leading-relaxed">
                        Handles all website computations, page rendering, and traffic routing instantly.
                    </p>
                </motion.div>

                {/* Data - Supabase */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="flex-1 bg-emerald-900 p-8 rounded-3xl border-2 border-emerald-800 shadow-xl flex flex-col items-center text-center text-white"
                >
                    <div className="w-20 h-20 rounded-full bg-emerald-500 flex items-center justify-center mb-6 text-white">
                        <Database className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">Supabase: The Vault</h3>
                    <p className="text-emerald-200 font-medium mb-4">Where the data lives.</p>
                    <p className="text-emerald-100 text-lg leading-relaxed">
                        Securely stores all doctor profiles, blog posts, and hospital records.
                    </p>
                </motion.div>

            </div>
        </Slide>
    );
}
