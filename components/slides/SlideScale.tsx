"use client";

import { Slide } from "@/components/ui/Slide";
import { motion } from "framer-motion";

export function SlideScale() {
    return (
        <Slide className="justify-start pt-12">
            <h2 className="text-sm md:text-lg uppercase tracking-[0.4em] text-slate-400 font-bold mb-16 text-left w-full">
                Website Scale
            </h2>
            <div className="flex-1 flex items-center justify-center w-full">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                    className="text-center"
                >
                    <h1 className="text-[10rem] md:text-[16rem] font-bold text-slate-900 leading-none tracking-tighter">
                        137
                    </h1>
                    <p className="text-3xl md:text-5xl font-bold text-slate-400 tracking-tight mt-4">
                        Total Pages
                    </p>
                    <p className="mt-12 text-slate-400 font-medium">
                        Based on complete hospital-provided content.
                    </p>
                </motion.div>
            </div>
        </Slide>
    );
}
