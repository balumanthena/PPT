"use client";

import { Slide } from "@/components/ui/Slide";
import { Coins, BarChart3, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export function SlideIndicativeCost() {
    return (
        <Slide className="justify-start pt-8 md:pt-12">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-12 md:mb-16 text-center tracking-tighter w-full shrink-0 relative z-20 bg-white/50 backdrop-blur-sm py-2 rounded-xl">
                Indicative Cost Range for Paid Plans
            </h2>

            <div className="flex-1 flex flex-col items-center justify-center w-full min-h-0 pt-4 relative z-10 gap-8">
                <div className="flex flex-col md:flex-row gap-6 md:gap-8 w-full max-w-6xl px-4">

                    {/* Pro Plan */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="flex-1 bg-white p-8 rounded-3xl border border-slate-200 shadow-xl text-center"
                    >
                        <div className="inline-block p-4 rounded-2xl bg-blue-50 mb-6">
                            <Coins className="w-8 h-8 text-blue-600" />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-2">Pro Tier</h3>
                        <p className="text-blue-600 font-bold text-3xl mb-4">₹1,500 - ₹3,000</p>
                        <p className="text-slate-500 font-medium">Monthly Estimate</p>
                        <div className="mt-6 pt-6 border-t border-slate-100 text-sm text-slate-500">
                            For High Traffic Spikes
                        </div>
                    </motion.div>

                    {/* Enterprise Plan */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex-1 bg-white p-8 rounded-3xl border border-slate-200 shadow-xl text-center"
                    >
                        <div className="inline-block p-4 rounded-2xl bg-purple-50 mb-6">
                            <BarChart3 className="w-8 h-8 text-purple-600" />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-2">Scale Tier</h3>
                        <p className="text-purple-600 font-bold text-3xl mb-4">₹3,500 - ₹6,000</p>
                        <p className="text-slate-500 font-medium">Monthly Estimate</p>
                        <div className="mt-6 pt-6 border-t border-slate-100 text-sm text-slate-500">
                            For Massive Growth
                        </div>
                    </motion.div>

                </div>

                <div className="bg-emerald-50 px-8 py-4 rounded-full border border-emerald-100 flex items-center gap-3">
                    <ShieldCheck className="w-6 h-6 text-emerald-600" />
                    <p className="text-emerald-800 font-medium text-lg">
                        Upgrades are strictly optional and based on actual usage.
                    </p>
                </div>
            </div>
        </Slide>
    );
}
