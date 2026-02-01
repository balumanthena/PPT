"use client";

import { Slide } from "@/components/ui/Slide";
import { Zap, Shield, Database, Layout } from "lucide-react";
import { motion } from "framer-motion";

export function SlideVercel() {
    const points = [
        {
            id: "01",
            icon: Layout,
            label: "Vercel: Frontend",
            desc: "Global Edge Network.",
            color: "bg-slate-900 text-white",
            border: "group-hover:border-slate-900"
        },
        {
            id: "02",
            icon: Database,
            label: "Supabase: Database",
            desc: "Postgres + Auth built-in.",
            color: "bg-emerald-500 text-white",
            border: "group-hover:border-emerald-500"
        },
        {
            id: "03",
            icon: Zap,
            label: "Fast & Free",
            desc: "Zero Cost Start.",
            color: "bg-yellow-400 text-yellow-900",
            border: "group-hover:border-yellow-400"
        },
        {
            id: "04",
            icon: Shield,
            label: "Auto-Secure",
            desc: "Enterprise Standard.",
            color: "bg-blue-500 text-white",
            border: "group-hover:border-blue-500"
        },
    ];

    return (
        <Slide className="justify-start items-start pt-4 md:pt-8 px-6 md:px-20">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 md:mb-8 text-left tracking-tighter w-full shrink-0 relative z-20 bg-white/50 backdrop-blur-sm py-2 rounded-xl">
                Vercel + Supabase: The Modern Powerhouse
            </h2>
            <div className="w-full pb-12 pt-4 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl">
                    {points.map((p, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            className={`group flex flex-col items-start p-8 bg-white rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 ${p.border}`}
                        >
                            <div className="flex w-full justify-between items-start mb-6">
                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${p.color} shadow-md transition-transform group-hover:scale-110`}>
                                    <p.icon className="w-7 h-7" strokeWidth={1.5} />
                                </div>
                                <span className="text-slate-200 font-bold text-3xl tracking-tighter opacity-50 group-hover:opacity-100 transition-opacity">
                                    {p.id}
                                </span>
                            </div>
                            <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-2">{p.label}</h3>
                            <p className="text-slate-500 font-medium">{p.desc}</p>
                        </motion.div>
                    ))}
                </div>
                <p className="mt-12 md:mt-16 text-emerald-700 font-medium text-center shrink-0 bg-emerald-50 px-6 py-2 rounded-full border border-emerald-100 inline-block">
                    Leveraging generous Free Tiers from global leaders.
                </p>
            </div>
        </Slide>
    );
}
