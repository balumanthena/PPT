"use client";

import { Slide } from "@/components/ui/Slide";
import { motion } from "framer-motion";

export function SlideTrafficCost() {
    return (
        <Slide className="justify-start pt-8 md:pt-12">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-12 md:mb-16 text-center tracking-tighter w-full shrink-0 relative z-20 bg-white/50 backdrop-blur-sm py-2 rounded-xl">
                Traffic Growth vs Operating Cost
            </h2>

            <div className="flex-1 flex flex-col items-center justify-center w-full min-h-0 pt-4 relative z-10 w-full max-w-5xl px-4">
                <div className="w-full flex items-end justify-between h-[300px] border-b-2 border-slate-200 pb-4 relative">

                    {/* Y-Axis Label */}
                    <div className="absolute top-0 left-0 text-slate-400 font-bold text-sm">₹ COST</div>

                    {/* Low Traffic */}
                    <div className="flex flex-col items-center w-1/3 group">
                        <motion.div
                            initial={{ height: 0 }} whileInView={{ height: "40px" }}
                            className="w-full max-w-[100px] bg-slate-200 rounded-t-xl mb-4 relative"
                        >
                            <span className="absolute -top-8 left-1/2 -translate-x-1/2 font-bold text-slate-400">₹0</span>
                        </motion.div>
                        <div className="text-center">
                            <p className="font-bold text-slate-700">Initial</p>
                            <p className="text-xs text-slate-400 uppercase tracking-wider">Low Traffic</p>
                        </div>
                    </div>

                    {/* Mid Traffic */}
                    <div className="flex flex-col items-center w-1/3 group">
                        <motion.div
                            initial={{ height: 0 }} whileInView={{ height: "120px" }} transition={{ delay: 0.2 }}
                            className="w-full max-w-[100px] bg-blue-100 rounded-t-xl mb-4 relative"
                        >
                            <span className="absolute -top-8 left-1/2 -translate-x-1/2 font-bold text-blue-600">₹2k</span>
                        </motion.div>
                        <div className="text-center">
                            <p className="font-bold text-slate-700">Growth</p>
                            <p className="text-xs text-slate-400 uppercase tracking-wider">Mid Traffic</p>
                        </div>
                    </div>

                    {/* High Traffic */}
                    <div className="flex flex-col items-center w-1/3 group">
                        <motion.div
                            initial={{ height: 0 }} whileInView={{ height: "240px" }} transition={{ delay: 0.4 }}
                            className="w-full max-w-[100px] bg-emerald-100 rounded-t-xl mb-4 relative"
                        >
                            <span className="absolute -top-8 left-1/2 -translate-x-1/2 font-bold text-emerald-600">₹5k</span>
                        </motion.div>
                        <div className="text-center">
                            <p className="font-bold text-slate-700">Viral</p>
                            <p className="text-xs text-slate-400 uppercase tracking-wider">High Traffic</p>
                        </div>
                    </div>

                </div>

                <p className="mt-12 text-slate-500 font-medium text-center bg-white px-6 py-3 rounded-full shadow-sm border border-slate-100">
                    Costs scale gradually and <span className="text-slate-900 font-bold">proportionally</span> to success. No sudden jumps.
                </p>
            </div>
        </Slide>
    );
}
