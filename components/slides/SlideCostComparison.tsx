"use client";

import { Slide } from "@/components/ui/Slide";
import { motion } from "framer-motion";

export function SlideCostComparison() {
    return (
        <Slide className="justify-start pt-8 md:pt-12">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-12 md:mb-16 text-center tracking-tighter w-full shrink-0">
                Total Cost of Ownership
            </h2>

            <div className="flex-1 flex flex-col items-center justify-center w-full min-h-0 gap-8">
                <div className="flex flex-col md:flex-row items-center justify-center w-full max-w-5xl gap-8 px-4">
                    {/* Hostinger VPS */}
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="flex-1 bg-slate-50 p-8 rounded-3xl border border-slate-200 text-center w-full">
                        <div className="text-slate-500 font-semibold mb-4 uppercase tracking-wide text-sm">Hostinger VPS</div>
                        <div className="text-4xl font-bold text-slate-700 mb-2">₹ Paid</div>
                        <div className="text-sm text-slate-400 mb-8">Monthly Fixed Rental</div>
                        <ul className="text-left space-y-2 text-slate-500 text-sm md:text-base">
                            <li>• Cost exists even with 0 traffic</li>
                            <li>• Paid SSL & Backups</li>
                            <li>• Manual Maintenance Costs</li>
                        </ul>
                    </motion.div>

                    {/* Vercel + Supabase */}
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="flex-1 bg-slate-900 p-8 rounded-3xl text-center shadow-2xl w-full scale-105">
                        <div className="text-slate-400 font-semibold mb-4 uppercase tracking-wide text-sm">Vercel + Supabase</div>
                        <div className="text-5xl font-bold text-emerald-400 mb-2">₹ 0</div>
                        <div className="text-sm text-slate-300 mb-8">Why it works?</div>
                        <ul className="text-left space-y-2 text-slate-300 text-sm md:text-base">
                            <li>• Generous Free Tiers for Growth</li>
                            <li>• Pay only when you scale massively</li>
                            <li>• 100% Enterprise Features included</li>
                        </ul>
                    </motion.div>
                </div>

                <p className="text-slate-500 font-medium text-center shrink-0 max-w-2xl bg-slate-50 px-6 py-2 rounded-full border border-slate-100">
                    "They give it away free to startups, knowing 1 in 100 will become a paying enterprise giant."
                </p>

            </div>
        </Slide>
    );
}
