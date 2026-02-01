"use client";

import { motion } from "framer-motion";

interface MetricProps {
    value: string;
    label: string;
}

export function Metric({ value, label }: MetricProps) {
    return (
        <div className="flex flex-col items-center justify-center text-center">
            <motion.span
                initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
                whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="text-[10rem] md:text-[14rem] font-bold tracking-tighter text-slate-900 leading-none"
            >
                {value}
            </motion.span>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.0, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col gap-2 mt-4"
            >
                <span className="text-3xl md:text-5xl font-bold text-slate-800 tracking-tight">
                    {label}
                </span>
            </motion.div>
        </div>
    );
}
