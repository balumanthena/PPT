"use client";

import { Slide } from "@/components/ui/Slide";
import { Hexagon, Cloud, Database } from "lucide-react";
import { motion } from "framer-motion";

export function SlideTechStack() {
    const stack = [
        {
            id: "01",
            icon: Cloud,
            label: "Cloud Hosting",
            desc: "Vercel Enterprise Network.",
            color: "bg-blue-50 text-blue-600",
            border: "group-hover:border-blue-200"
        },
        {
            id: "02",
            icon: Hexagon,
            label: "Backend Logic",
            desc: "Node.js (Secure & Fast).",
            color: "bg-green-50 text-green-600",
            border: "group-hover:border-green-200"
        },
        {
            id: "03",
            icon: Database,
            label: "Secure Database",
            desc: "Supabase PostgreSQL.",
            color: "bg-emerald-50 text-emerald-600",
            border: "group-hover:border-emerald-200"
        },
    ];

    return (
        <Slide className="justify-start items-start pt-8 md:pt-12 px-6 md:px-20">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-12 md:mb-16 text-left tracking-tighter w-full shrink-0 relative z-20 bg-white/50 backdrop-blur-sm py-2 rounded-xl">
                Technology Stack Summary
            </h2>

            <div className="w-full pt-4 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 w-full max-w-6xl px-4">
                    {stack.map((s, i) => (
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

                <p className="mt-12 text-slate-400 font-medium text-center shrink-0 max-w-3xl">
                    A world-class combination selected for long-term stability.
                </p>
            </div>
        </Slide>
    );
}
