"use client";

import { Slide } from "@/components/ui/Slide";
import { Lock, Key, Cloud } from "lucide-react";
import { motion } from "framer-motion";

export function SlideSecurity() {
    const points = [
        {
            id: "01",
            icon: Cloud,
            label: "Cloud Security",
            desc: "Global enterprise firewalls.",
            color: "bg-sky-50 text-sky-600",
            border: "group-hover:border-sky-200"
        },
        {
            id: "02",
            icon: Lock,
            label: "Data Encryption",
            desc: "Unreadable if stolen.",
            color: "bg-teal-50 text-teal-600",
            border: "group-hover:border-teal-200"
        },
        {
            id: "03",
            icon: Key,
            label: "Access Control",
            desc: "Authorized access only.",
            color: "bg-slate-100 text-slate-700",
            border: "group-hover:border-slate-300"
        },
    ];

    return (
        <Slide className="justify-start items-start pt-8 md:pt-12 px-6 md:px-20">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-12 md:mb-16 text-left tracking-tighter w-full shrink-0 relative z-20 bg-white/50 backdrop-blur-sm py-2 rounded-xl">
                Security & Data Safety
            </h2>

            <div className="w-full pt-4 relative z-10 max-w-6xl">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 w-full">
                    {points.map((p, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.15 }}
                            className={`group flex flex-col items-start p-8 bg-white rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 ${p.border}`}
                        >
                            <div className="flex w-full justify-between items-start mb-6">
                                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${p.color} transition-transform group-hover:scale-110`}>
                                    <p.icon className="w-8 h-8" strokeWidth={1.5} />
                                </div>
                                <span className="text-slate-200 font-bold text-4xl tracking-tighter opacity-50 group-hover:opacity-100 transition-opacity">
                                    {p.id}
                                </span>
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">{p.label}</h3>
                            <p className="text-slate-500 leading-relaxed font-medium">
                                {p.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </Slide>
    );
}
