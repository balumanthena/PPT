"use client";

import { Slide } from "@/components/ui/Slide";
import { motion } from "framer-motion";
import { User, Cloud, Building2, ArrowRight } from "lucide-react";

export function SlideArchitecture() {
    return (
        <Slide className="justify-start pt-8 md:pt-12">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-16 md:mb-24 text-center tracking-tighter w-full shrink-0 relative z-20 bg-white/50 backdrop-blur-sm py-2 rounded-xl">
                Seamless Patient Experience
            </h2>

            <div className="flex-1 flex items-center justify-center w-full min-h-0 relative z-10">
                <div className="flex items-center gap-4 md:gap-8 max-w-6xl w-full justify-between px-4">

                    {/* Patient */}
                    <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="flex flex-col items-center text-center">
                        <div className="w-24 h-24 md:w-32 md:h-32 bg-white rounded-full flex items-center justify-center shadow-lg border border-slate-100 mb-4">
                            <User className="w-10 h-10 md:w-14 md:h-14 text-slate-700" />
                        </div>
                        <span className="font-bold text-slate-900 text-xl md:text-2xl">Patient</span>
                        <span className="text-slate-400 font-medium text-sm md:text-base mt-1">Anywhere, Any Device</span>
                    </motion.div>

                    <ArrowRight className="w-8 h-8 md:w-12 md:h-12 text-slate-300" />

                    {/* Cloud */}
                    <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.2 }} className="flex flex-col items-center text-center">
                        <div className="w-32 h-32 md:w-40 md:h-40 bg-slate-900 rounded-3xl flex items-center justify-center shadow-2xl mb-4 relative z-10">
                            <Cloud className="w-14 h-14 md:w-20 md:h-20 text-white" />
                        </div>
                        <span className="font-bold text-slate-900 text-xl md:text-2xl">Secure Bridge</span>
                        <span className="text-slate-400 font-medium text-sm md:text-base mt-1">Invisible & Instant</span>
                    </motion.div>

                    <ArrowRight className="w-8 h-8 md:w-12 md:h-12 text-slate-300" />

                    {/* Hospital */}
                    <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.4 }} className="flex flex-col items-center text-center">
                        <div className="w-24 h-24 md:w-32 md:h-32 bg-white rounded-full flex items-center justify-center shadow-lg border border-slate-100 mb-4">
                            <Building2 className="w-10 h-10 md:w-14 md:h-14 text-slate-700" />
                        </div>
                        <span className="font-bold text-slate-900 text-xl md:text-2xl">Stork Hospital</span>
                        <span className="text-slate-400 font-medium text-sm md:text-base mt-1">Digital Front Desk</span>
                    </motion.div>

                </div>
            </div>
        </Slide>
    );
}
