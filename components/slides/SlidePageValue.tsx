"use client";

import { Slide } from "@/components/ui/Slide";
import { LayoutTemplate, FileText, Compass, Zap, Smartphone } from "lucide-react";
import { motion } from "framer-motion";

export function SlidePageValue() {
    const values = [
        {
            id: "01",
            icon: LayoutTemplate,
            label: "Custom Design",
            desc: "Pixel-perfect brand alignment.",
            color: "bg-blue-50 text-blue-600",
            border: "group-hover:border-blue-200"
        },
        {
            id: "02",
            icon: FileText,
            label: "Content Integration",
            desc: "Expert medical copywriting.",
            color: "bg-indigo-50 text-indigo-600",
            border: "group-hover:border-indigo-200"
        },
        {
            id: "03",
            icon: Compass,
            label: "User Journey",
            desc: "Intuitive patient navigation.",
            color: "bg-violet-50 text-violet-600",
            border: "group-hover:border-violet-200"
        },
        {
            id: "04",
            icon: Smartphone,
            label: "Mobile First",
            desc: "100% Responsive layout.",
            color: "bg-purple-50 text-purple-600",
            border: "group-hover:border-purple-200"
        },
        {
            id: "05",
            icon: Zap,
            label: "Speed Optimized",
            desc: "Google Core Vitals ready.",
            color: "bg-fuchsia-50 text-fuchsia-600",
            border: "group-hover:border-fuchsia-200"
        },
    ];

    return (
        <Slide className="justify-start items-start pt-8 md:pt-12 px-6 md:px-20">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-12 md:mb-16 text-left tracking-tighter w-full shrink-0">
                Anatomy of a Premium Page
            </h2>

            <div className="w-full pt-4 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl px-4">
                    {values.map((v, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            className={`group flex flex-col items-start p-6 bg-white rounded-[1.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 ${v.border}`}
                        >
                            <div className="flex w-full justify-between items-start mb-4">
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${v.color} transition-transform group-hover:scale-110`}>
                                    <v.icon className="w-6 h-6" strokeWidth={1.5} />
                                </div>
                                <span className="text-slate-200 font-bold text-3xl tracking-tighter opacity-50 group-hover:opacity-100 transition-opacity">
                                    {v.id}
                                </span>
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 mb-1">{v.label}</h3>
                            <p className="text-slate-500 font-medium text-sm">{v.desc}</p>
                        </motion.div>
                    ))}
                </div>
                <p className="mt-8 md:mt-12 text-slate-400 font-medium text-center shrink-0">
                    Delivering 137 complete digital products, not just "pages".
                </p>
            </div>
        </Slide>
    );
}
