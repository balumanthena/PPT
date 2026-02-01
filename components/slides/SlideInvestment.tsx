"use client";

import { Slide } from "@/components/ui/Slide";
import { motion } from "framer-motion";

export function SlideInvestment() {
    return (
        <Slide className="justify-start pt-8 md:pt-12">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-8 md:mb-12 text-center tracking-tighter w-full shrink-0">
                Investment vs. Scope Delivered
            </h2>

            <div className="flex-1 flex flex-col items-center justify-center w-full min-h-0">
                <div className="flex items-end justify-center gap-12 md:gap-32 w-full max-w-4xl h-72 md:h-80 pb-8 border-b border-slate-200">

                    {/* Left Bar */}
                    <div className="flex flex-col items-center gap-4 group opacity-50">
                        <motion.div
                            initial={{ height: 0 }}
                            whileInView={{ height: "120px" }}
                            transition={{ duration: 1.0, ease: "circOut" }}
                            className="w-24 md:w-36 bg-slate-200 rounded-t-lg relative"
                        >
                            <div className="absolute -top-8 w-full text-center font-bold text-slate-500 text-sm md:text-base">90 Pages</div>
                        </motion.div>
                        <span className="text-xl md:text-2xl font-bold text-slate-400">₹1.15 L</span>
                    </div>

                    {/* Right Bar */}
                    <div className="flex flex-col items-center gap-4">
                        <motion.div
                            initial={{ height: 0 }}
                            whileInView={{ height: "200px" }}
                            transition={{ duration: 1.2, delay: 0.2, ease: "circOut" }}
                            className="w-24 md:w-36 bg-slate-900 rounded-t-lg relative shadow-xl"
                        >
                            <div className="absolute -top-8 w-full text-center font-bold text-slate-900 text-sm md:text-base">137 Pages</div>
                        </motion.div>
                        <div className="flex flex-col items-center">
                            <span className="text-3xl md:text-5xl font-bold text-slate-900 leading-none mb-1">₹1.85 L</span>
                            <span className="text-sm font-medium text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">+52% Volume</span>
                        </div>
                    </div>
                </div>
                <p className="mt-8 md:mt-12 text-slate-500 font-medium text-center max-w-xl">
                    Investment scales proportionally with the confirmed scope increase.
                </p>
            </div>
        </Slide>
    );
}
