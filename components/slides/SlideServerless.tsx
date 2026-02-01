"use client";

import { Slide } from "@/components/ui/Slide";
import { Power, PowerOff } from "lucide-react";
import { motion } from "framer-motion";

export function SlideServerless() {
    return (
        <Slide className="justify-start pt-8 md:pt-12">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-12 md:mb-16 text-center tracking-tighter w-full shrink-0 relative z-20 bg-white/50 backdrop-blur-sm py-2 rounded-xl">
                Backend vs VPS Comparison
            </h2>

            <div className="flex-1 flex flex-col items-center justify-center w-full min-h-0 pt-4 relative z-10 gap-8">
                <div className="flex flex-col md:flex-row gap-8 w-full max-w-5xl">

                    {/* Traditional */}
                    <motion.div initial={{ opacity: 0.5 }} whileInView={{ opacity: 0.5 }} className="flex-1 bg-slate-50 p-8 rounded-3xl border border-slate-200 grayscale opacity-75 text-center">
                        <div className="flex flex-col items-center gap-4 mb-4">
                            <Power className="w-12 h-12 text-slate-400" strokeWidth={1.5} />
                            <h3 className="text-2xl font-bold text-slate-600">Always-On Server</h3>
                        </div>
                        <p className="text-slate-500 text-lg leading-relaxed">
                            Like a car with the engine running 24/7. Consumes resources and costs money even when parked.
                        </p>
                    </motion.div>

                    {/* Modern */}
                    <motion.div initial={{ scale: 0.95 }} whileInView={{ scale: 1 }} className="flex-1 bg-white p-8 rounded-3xl border-2 border-emerald-500 shadow-xl text-center">
                        <div className="flex flex-col items-center gap-4 mb-4">
                            <PowerOff className="w-12 h-12 text-emerald-600" strokeWidth={1.5} />
                            <h3 className="text-2xl font-bold text-emerald-900">On-Demand Backend</h3>
                        </div>
                        <p className="text-slate-600 font-medium text-lg leading-relaxed">
                            Like a smart elevator. Only moves when you press the button. Zero waste, maximum efficiency.
                        </p>
                    </motion.div>
                </div>
            </div>
        </Slide>
    );
}
