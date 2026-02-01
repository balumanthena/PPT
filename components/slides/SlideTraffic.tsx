"use client";

import { Slide } from "@/components/ui/Slide";
import { motion } from "framer-motion";
import { Users } from "lucide-react";

export function SlideTraffic() {
    return (
        <Slide className="justify-center items-center">
            <div className="flex flex-col items-center">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    className="relative"
                >
                    <h2 className="text-8xl md:text-[10rem] font-bold text-slate-900 tracking-tighter leading-none">
                        25,000<span className="text-emerald-500">+</span>
                    </h2>
                    <div className="absolute -right-8 top-0 md:top-8 animate-pulse">
                        <Users className="w-12 h-12 md:w-16 md:h-16 text-slate-200" />
                    </div>
                </motion.div>

                <p className="text-2xl md:text-4xl text-slate-500 font-medium mt-4 md:mt-8 tracking-tight">
                    Expected Monthly Visits
                </p>

                <div className="mt-12 md:mt-16 p-6 bg-slate-50 rounded-2xl border border-slate-100 max-w-xl text-center">
                    <p className="text-slate-600 text-lg">
                        High traffic volume demands a robust, zero-downtime infrastructure.
                    </p>
                </div>
            </div>
        </Slide>
    );
}
