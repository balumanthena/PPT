"use client";

import { Slide } from "@/components/ui/Slide";
import { Bell, UserCheck, FileSignature, Rocket } from "lucide-react";
import { motion } from "framer-motion";

export function SlideUpgradeFlow() {
    const steps = [
        { icon: Bell, label: "Usage Alert", desc: "System notifies at 80% limit" },
        { icon: UserCheck, label: "Admin Review", desc: "IT Team verifies need" },
        { icon: FileSignature, label: "Approval", desc: "Director / MD Sign-off" },
        { icon: Rocket, label: "Activation", desc: "Seamless switch" },
    ];

    return (
        <Slide className="justify-start pt-8 md:pt-12">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-12 md:mb-16 text-center tracking-tighter w-full shrink-0 relative z-20 bg-white/50 backdrop-blur-sm py-2 rounded-xl">
                Upgrade Approval Flow
            </h2>

            <div className="flex-1 flex flex-col items-center justify-center w-full min-h-0 pt-4 relative z-10">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 w-full max-w-7xl px-4">
                    {steps.map((s, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.15 }}
                            className="flex flex-col items-center text-center relative"
                        >
                            {/* Connector Line */}
                            {i < steps.length - 1 && (
                                <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-slate-200 -z-10" />
                            )}

                            <div className="w-20 h-20 rounded-full bg-white border-2 border-slate-100 shadow-lg flex items-center justify-center mb-6 z-10">
                                <s.icon className="w-8 h-8 text-slate-700" strokeWidth={1.5} />
                            </div>
                            <div className="bg-slate-50 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                                Step 0{i + 1}
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">{s.label}</h3>
                            <p className="text-slate-500 text-sm font-medium">{s.desc}</p>
                        </motion.div>
                    ))}
                </div>

                <p className="mt-16 text-slate-400 font-medium text-center italic">
                    No automatic upgrades. You are always in control.
                </p>
            </div>
        </Slide>
    );
}
