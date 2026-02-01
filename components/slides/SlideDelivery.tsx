"use client";

import { Slide } from "@/components/ui/Slide";
import { motion } from "framer-motion";

export function SlideDelivery() {
    return (
        <Slide className="items-center justify-center text-center !bg-slate-900" sectionClassName="!bg-slate-900">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="flex flex-col items-center"
            >
                <span className="inline-block px-4 py-1.5 rounded-full bg-slate-800 text-slate-300 font-semibold text-sm tracking-wide mb-8 uppercase">
                    Next Steps
                </span>
                <h1 className="text-5xl md:text-8xl font-bold text-white mb-8 tracking-tighter">
                    Ready to Launch.
                </h1>
                <p className="text-xl md:text-3xl text-slate-400 font-light max-w-2xl mx-auto mb-12">
                    Awaiting your approval to begin final production deployment.
                </p>

                <div className="w-24 h-1 bg-emerald-500 rounded-full"></div>
            </motion.div>
        </Slide>
    );
}
