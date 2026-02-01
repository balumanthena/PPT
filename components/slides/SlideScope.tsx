"use client";

import { Slide } from "@/components/ui/Slide";
import { motion } from "framer-motion";

export function SlideScope() {
    const steps = [
        { label: "Initial Estimate", value: "70 Pages" },
        { label: "Detailed Review", value: "90 Pages" },
        { label: "Final Confirmed", value: "137 Pages" },
    ];

    return (
        <Slide className="justify-start pt-8 md:pt-12">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-12 md:mb-16 text-center tracking-tighter w-full shrink-0">
                Scope Evolution: 70 → 137 Pages
            </h2>

            <div className="flex-1 flex flex-col items-center justify-center w-full min-h-0">
                <div className="relative w-full max-w-5xl flex justify-between items-center px-4">
                    {/* Connecting Line */}
                    <motion.div
                        className="absolute top-[30%] left-0 w-full h-1.5 bg-slate-100 rounded-full -z-10"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                        style={{ originX: 0 }}
                    />

                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: index * 0.3 }}
                            className="flex flex-col items-center bg-white p-6 rounded-2xl border border-slate-100 shadow-sm min-w-[160px] md:min-w-[220px]"
                        >
                            <div className={`text-4xl md:text-5xl font-bold mb-3 ${index === 2 ? 'text-slate-900' : 'text-slate-300'}`}>
                                {step.value.split(" ")[0]}
                                <span className="text-sm md:text-base font-normal text-slate-400 ml-1">pgs</span>
                            </div>
                            <div className="text-sm md:text-base font-medium text-slate-500 text-center uppercase tracking-wide">{step.label}</div>
                        </motion.div>
                    ))}
                </div>
                <p className="mt-12 md:mt-20 text-slate-500 font-medium text-lg text-center max-w-3xl">
                    This expansion ensures every department and service has a dedicated, discoverable entry point.
                </p>
            </div>
        </Slide>
    );
}
