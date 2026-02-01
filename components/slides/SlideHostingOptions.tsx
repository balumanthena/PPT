"use client";

import { Slide } from "@/components/ui/Slide";
import { motion } from "framer-motion";

export function SlideHostingOptions() {
    return (
        <Slide className="justify-start pt-8 md:pt-12">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-12 md:mb-16 text-center tracking-tighter w-full shrink-0">
                Infrastructure Decision
            </h2>

            <div className="flex-1 flex flex-col md:flex-row items-stretch justify-center gap-6 md:gap-12 w-full max-w-6xl px-4 min-h-0">
                {/* Option A */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="flex-1 bg-slate-50 rounded-3xl p-8 md:p-12 border border-slate-200 flex flex-col items-center justify-center text-center opacity-80"
                >
                    <div className="w-16 h-16 rounded-full bg-slate-200 flex items-center justify-center mb-6 text-slate-500 font-bold text-2xl">A</div>
                    <h3 className="text-2xl md:text-3xl font-bold text-slate-700 mb-4">Hostinger VPS</h3>
                    <ul className="space-y-3 text-slate-500 text-lg text-left w-full pl-8">
                        <li className="list-disc">Fixed monthly rental</li>
                        <li className="list-disc">Manual maintenance</li>
                        <li className="list-disc">Paid add-ons (SSL, Backups)</li>
                    </ul>
                </motion.div>

                {/* Option B */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="flex-1 bg-white rounded-3xl p-8 md:p-12 border-2 border-slate-900 shadow-2xl flex flex-col items-center justify-center text-center relative"
                >
                    <div className="absolute top-0 right-0 bg-slate-900 text-white px-4 py-1 rounded-bl-xl rounded-tr-2xl font-bold text-sm tracking-wide">
                        RECOMMENDED
                    </div>
                    <div className="w-16 h-16 rounded-full bg-slate-900 flex items-center justify-center mb-6 text-white font-bold text-2xl">B</div>
                    <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">Vercel + Supabase</h3>
                    <ul className="space-y-3 text-slate-600 text-lg text-left w-full pl-8 font-medium">
                        <li className="list-disc">Free Tier (Generous)</li>
                        <li className="list-disc">Zero maintenance</li>
                        <li className="list-disc">Enterprise-grade Security</li>
                    </ul>
                </motion.div>
            </div>
        </Slide>
    );
}
