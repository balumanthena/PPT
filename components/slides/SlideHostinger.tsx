"use client";

import { Slide } from "@/components/ui/Slide";
import { Server, Settings, AlertTriangle, CreditCard } from "lucide-react";
import { motion } from "framer-motion";

export function SlideHostinger() {
    const points = [
        {
            id: "01",
            icon: CreditCard,
            label: "Recurring Fees",
            desc: "Monthly bill regardless of usage.",
            color: "bg-rose-50 text-rose-600",
            border: "group-hover:border-rose-200"
        },
        {
            id: "02",
            icon: Settings,
            label: "IT Maintenance",
            desc: "Requires manual server updates.",
            color: "bg-slate-100 text-slate-600",
            border: "group-hover:border-slate-300"
        },
        {
            id: "03",
            icon: AlertTriangle,
            label: "Security Risk",
            desc: "You are responsible for patches.",
            color: "bg-amber-50 text-amber-600",
            border: "group-hover:border-amber-200"
        },
        {
            id: "04",
            icon: Server,
            label: "Manual Scale",
            desc: "Downtime during upgrades.",
            color: "bg-orange-50 text-orange-600",
            border: "group-hover:border-orange-200"
        },
    ];

    return (
        <Slide className="justify-start items-start pt-4 md:pt-8 px-6 md:px-20">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-500 mb-6 md:mb-8 text-left tracking-tighter w-full shrink-0 relative z-20 bg-white/50 backdrop-blur-sm py-2 rounded-xl">
                Hostinger VPS: The "Hidden Cost" Trap
            </h2>
            <div className="w-full pb-12 pt-4 relative z-10 opacity-90 mix-blend-multiply">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl">
                    {points.map((p, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            className={`group flex flex-col items-start p-8 bg-slate-50/50 rounded-[2rem] border border-slate-200 hover:bg-white hover:shadow-xl transition-all duration-300 ${p.border}`}
                        >
                            <div className="flex w-full justify-between items-start mb-6">
                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${p.color} transition-transform group-hover:scale-110`}>
                                    <p.icon className="w-7 h-7" strokeWidth={1.5} />
                                </div>
                                <span className="text-slate-300 font-bold text-3xl tracking-tighter opacity-50 group-hover:opacity-100 transition-opacity">
                                    {p.id}
                                </span>
                            </div>
                            <h3 className="text-xl font-bold text-slate-600 mb-2 group-hover:text-slate-900 transition-colors">{p.label}</h3>
                            <p className="text-slate-400 font-medium group-hover:text-slate-500 transition-colors">{p.desc}</p>
                        </motion.div>
                    ))}
                </div>
                <p className="mt-12 md:mt-16 text-slate-400 font-medium italic text-left shrink-0">
                    Monthly rental fees apply even if traffic is low.
                </p>
            </div>
        </Slide>
    );
}
