"use client";

import { Slide } from "@/components/ui/Slide";
import { Globe, Stethoscope, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

export function SlideRole() {
    const roles = [
        {
            id: "01",
            icon: Globe,
            label: "Corporate Identity",
            desc: "The official digital face of Stork Hospital.",
            color: "bg-blue-50 text-blue-600",
            border: "group-hover:border-blue-200"
        },
        {
            id: "02",
            icon: Stethoscope,
            label: "Clinical Services",
            desc: "Showcasing all medical departments & facilities.",
            color: "bg-emerald-50 text-emerald-600",
            border: "group-hover:border-emerald-200"
        },
        {
            id: "03",
            icon: BookOpen,
            label: "Patient Education",
            desc: "Health blogs and community awareness.",
            color: "bg-amber-50 text-amber-600",
            border: "group-hover:border-amber-200"
        },
    ];

    return (
        <Slide className="justify-start items-start pt-8 md:pt-12 px-6 md:px-20">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-12 md:mb-16 text-left tracking-tighter w-full shrink-0 relative z-20">
                Strategic Digital Asset
            </h2>

            <div className="w-full pt-4 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl w-full px-4">
                    {roles.map((r, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.15 }}
                            className={`group flex flex-col items-start p-8 bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 ${r.border}`}
                        >
                            <div className="flex w-full justify-between items-start mb-6">
                                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${r.color} transition-transform group-hover:scale-110`}>
                                    <r.icon className="w-8 h-8" strokeWidth={1.5} />
                                </div>
                                <span className="text-slate-200 font-bold text-4xl tracking-tighter opacity-50 group-hover:opacity-100 transition-opacity">
                                    {r.id}
                                </span>
                            </div>

                            <h3 className="text-2xl font-bold text-slate-900 mb-2">{r.label}</h3>
                            <p className="text-slate-500 font-medium leading-relaxed">
                                {r.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
                <p className="mt-12 md:mt-20 text-slate-400 font-medium text-center shrink-0 max-w-2xl mx-auto">
                    More than software—it's your 24/7 digital front desk.
                </p>
            </div>
        </Slide>
    );
}
