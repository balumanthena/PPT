"use client";

import { Slide } from "@/components/ui/Slide";
import { ShieldCheck, Database, ServerCrash } from "lucide-react";
import { motion } from "framer-motion";

export function SlideHospitalValue() {
    const values = [
        {
            id: "01",
            icon: ShieldCheck,
            label: "System Stability",
            desc: "Zero-downtime architecture.",
            color: "bg-indigo-50 text-indigo-600",
            border: "group-hover:border-indigo-200"
        },
        {
            id: "02",
            icon: Database,
            label: "Structured Data",
            desc: "Organized content architecture.",
            color: "bg-cyan-50 text-cyan-600",
            border: "group-hover:border-cyan-200"
        },
        {
            id: "03",
            icon: ServerCrash,
            label: "Crash Proof",
            desc: "Redundant global CDN (99.99%).",
            color: "bg-violet-50 text-violet-600",
            border: "group-hover:border-violet-200"
        },
    ];

    return (
        <Slide className="justify-start items-start pt-8 md:pt-12 px-6 md:px-20">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-12 md:mb-16 text-left tracking-tighter w-full shrink-0 relative z-20">
                Structure & Stability
            </h2>
            <div className="w-full pt-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 w-full max-w-6xl px-4">
                    {values.map((v, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.15, duration: 0.6 }}
                            className={`group flex flex-col items-start p-8 bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 ${v.border}`}
                        >
                            <div className="flex w-full justify-between items-start mb-6">
                                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${v.color} transition-transform group-hover:scale-110`}>
                                    <v.icon className="w-8 h-8" strokeWidth={1.5} />
                                </div>
                                <span className="text-slate-200 font-bold text-4xl tracking-tighter opacity-50 group-hover:opacity-100 transition-opacity">
                                    {v.id}
                                </span>
                            </div>

                            <h3 className="text-2xl font-bold text-slate-900 mb-3">{v.label}</h3>
                            <p className="text-slate-500 font-medium leading-relaxed">
                                {v.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
                <p className="mt-12 md:mt-20 text-slate-400 font-medium text-lg text-center max-w-3xl shrink-0">
                    A technical foundation designed to last for the next decade.
                </p>
            </div>
        </Slide>
    );
}
