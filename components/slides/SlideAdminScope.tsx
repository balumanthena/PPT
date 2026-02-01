"use client";

import { Slide } from "@/components/ui/Slide";
import { PenTool, Youtube, Edit3 } from "lucide-react";
import { motion } from "framer-motion";

export function SlideAdminScope() {
    const scope = [
        {
            id: "01",
            icon: PenTool,
            label: "Blog Publishing",
            desc: "Write & publish updates.",
            color: "bg-rose-50 text-rose-600",
            border: "group-hover:border-rose-200"
        },
        {
            id: "02",
            icon: Youtube,
            label: "Video Management",
            desc: "One-click embed integration.",
            color: "bg-red-50 text-red-600",
            border: "group-hover:border-red-200"
        },
        {
            id: "03",
            icon: Edit3,
            label: "Content Updates",
            desc: "Edit text & images instantly.",
            color: "bg-orange-50 text-orange-600",
            border: "group-hover:border-orange-200"
        },
    ];

    return (
        <Slide className="justify-start items-start pt-8 md:pt-12 px-6 md:px-20">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-12 md:mb-16 text-left tracking-tighter w-full shrink-0">
                Simplified Content Control
            </h2>
            <div className="w-full pt-4 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl w-full px-4">
                    {scope.map((s, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.15 }}
                            className={`group flex flex-col items-start p-8 bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 ${s.border}`}
                        >
                            <div className="flex w-full justify-between items-start mb-6">
                                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${s.color} transition-transform group-hover:scale-110`}>
                                    <s.icon className="w-8 h-8" strokeWidth={1.5} />
                                </div>
                                <span className="text-slate-200 font-bold text-4xl tracking-tighter opacity-50 group-hover:opacity-100 transition-opacity">
                                    {s.id}
                                </span>
                            </div>

                            <h3 className="text-xl font-bold text-slate-900 mb-2">{s.label}</h3>
                            <p className="text-slate-500 font-medium">{s.desc}</p>
                        </motion.div>
                    ))}
                </div>
                <p className="mt-12 md:mt-16 text-slate-500 font-medium text-lg md:text-xl text-center max-w-2xl">
                    Designed for non-technical hospital staff to manage effortlessly.
                </p>
            </div>
        </Slide>
    );
}
