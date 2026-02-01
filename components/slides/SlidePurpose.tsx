"use client";

import { Slide } from "@/components/ui/Slide";
import { Building2, PenTool, Youtube } from "lucide-react";
import { motion } from "framer-motion";

export function SlidePurpose() {
    const reqs = [
        {
            id: "01",
            icon: Building2,
            title: "Corporate Identity",
            desc: "The official premium digital presence.",
            color: "bg-blue-50 text-blue-600",
            border: "group-hover:border-blue-200"
        },
        {
            id: "02",
            icon: PenTool,
            title: "Dynamic Blogs",
            desc: "Managing health articles & updates.",
            color: "bg-rose-50 text-rose-600",
            border: "group-hover:border-rose-200"
        },
        {
            id: "03",
            icon: Youtube,
            title: "Video Gallery",
            desc: "Seamless YouTube video integration.",
            color: "bg-purple-50 text-purple-600",
            border: "group-hover:border-purple-200"
        },
    ];

    return (
        <Slide className="justify-start items-start pt-8 md:pt-12 px-6 md:px-20">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-12 md:mb-16 text-left tracking-tighter w-full shrink-0 relative z-20">
                Delivery Requirements
            </h2>
            <div className="w-full pt-4 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl px-4">
                    {reqs.map((r, i) => (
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

                            <h3 className="text-2xl font-bold text-slate-900 mb-3">{r.title}</h3>
                            <p className="text-slate-500 font-medium leading-relaxed">
                                {r.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </Slide>
    );
}
