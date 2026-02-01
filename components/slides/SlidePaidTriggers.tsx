"use client";

import { Slide } from "@/components/ui/Slide";
import { CheckCircle2, TrendingUp, Users, HardDrive } from "lucide-react";
import { motion } from "framer-motion";

export function SlidePaidTriggers() {
    return (
        <Slide className="justify-start pt-8 md:pt-12">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-12 md:mb-16 text-center tracking-tighter w-full shrink-0 relative z-20 bg-white/50 backdrop-blur-sm py-2 rounded-xl">
                When Paid Cloud Plans Are Required
            </h2>

            <div className="flex-1 flex flex-col items-center justify-center w-full min-h-0 pt-4 relative z-10">
                <div className="flex flex-col md:flex-row gap-8 w-full max-w-6xl px-4">

                    {/* Current State */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="flex-1 bg-emerald-50 p-8 rounded-3xl border border-emerald-100 flex flex-col justify-center"
                    >
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center">
                                <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                            </div>
                            <h3 className="text-2xl font-bold text-emerald-900">Current Status</h3>
                        </div>
                        <p className="text-emerald-800 text-lg font-medium leading-relaxed mb-4">
                            Stork Hospital's current scale is fully covered by the generous Free Tiers.
                        </p>
                        <div className="inline-flex items-center px-4 py-2 bg-emerald-100 rounded-full w-fit">
                            <span className="text-emerald-700 font-bold text-sm">₹0 Monthly Cost Today</span>
                        </div>
                    </motion.div>

                    {/* Future Triggers */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex-[1.5] bg-white p-8 rounded-3xl border border-slate-200 shadow-xl"
                    >
                        <h3 className="text-2xl font-bold text-slate-900 mb-8">Future Upgrade Triggers</h3>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center shrink-0">
                                    <Users className="w-5 h-5 text-slate-600" />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-slate-800">Viral Traffic Spikes</h4>
                                    <p className="text-slate-500">If monthly visitors consistently exceed 100,000+.</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center shrink-0">
                                    <HardDrive className="w-5 h-5 text-slate-600" />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-slate-800">Massive Storage</h4>
                                    <p className="text-slate-500">If we store terabytes of high-res medical scans or videos.</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center shrink-0">
                                    <TrendingUp className="w-5 h-5 text-slate-600" />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-slate-800">Commercial Expansion</h4>
                                    <p className="text-slate-500">Upgrading is a sign of massive success, and is fully optional.</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </Slide>
    );
}
