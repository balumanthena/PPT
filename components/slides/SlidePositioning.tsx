"use client";

import { Slide } from "@/components/ui/Slide";
import { motion } from "framer-motion";

export function SlidePositioning() {
    return (
        <Slide>
            <div className="text-center max-w-5xl">
                <h2 className="text-sm md:text-base font-bold uppercase tracking-[0.4em] text-slate-400 mb-16">
                    ALIGNMENT
                </h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.0 }}
                    className="text-5xl md:text-7xl font-bold text-slate-900 leading-tight tracking-tight"
                >
                    The investment reflects the <span className="text-slate-400">final, fully-defined scope.</span>
                </motion.p>
            </div>
        </Slide>
    );
}
