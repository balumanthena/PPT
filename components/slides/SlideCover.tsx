"use client";

import { Slide } from "@/components/ui/Slide";
import { motion } from "framer-motion";

export function SlideCover() {
    return (
        <Slide className="items-center justify-center text-center">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, ease: "circOut" }}
            >
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm text-slate-500 font-medium text-xs md:text-sm tracking-widest uppercase mb-12"
                >
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Executive Proposal
                </motion.div>

                <h1 className="text-7xl md:text-9xl font-bold text-slate-900 mb-8 tracking-tighter leading-none">
                    Stork Hospital
                </h1>
                <p className="text-3xl md:text-5xl text-slate-500 font-light tracking-tight mb-16 max-w-4xl mx-auto leading-tight">
                    Strategy for <span className="text-slate-900 font-normal">Digital Excellence</span> & <span className="text-slate-900 font-normal">Infrastructure</span>
                </p>

                <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 text-slate-400 font-medium text-sm md:text-base tracking-wide">
                    <div className="flex items-center gap-2">
                        <span className="uppercase text-slate-300">Prepared For</span>
                        <span className="text-slate-900 font-semibold">Board of Directors</span>
                    </div>
                    <span className="hidden md:block w-px h-6 bg-slate-200"></span>
                    <div className="flex items-center gap-2">
                        <span className="uppercase text-slate-300">Date</span>
                        <span className="text-slate-900 font-semibold">January 2026</span>
                    </div>
                </div>
            </motion.div>
        </Slide>
    );
}
