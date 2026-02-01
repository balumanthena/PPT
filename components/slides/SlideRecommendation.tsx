"use client";

import { Slide } from "@/components/ui/Slide";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

export function SlideRecommendation() {
    return (
        <Slide className="justify-start pt-8 md:pt-12">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-12 md:mb-16 text-center tracking-tighter w-full shrink-0">
                Strategic Path Forward
            </h2>

            <div className="flex-1 flex flex-col items-center justify-center w-full min-h-0 gap-6">

                <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} className="flex items-center gap-6 w-full max-w-4xl bg-slate-900 text-white p-8 rounded-2xl shadow-xl">
                    <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold">1</div>
                    <div>
                        <h3 className="text-2xl font-bold">Approve Modern Cloud Infrastructure</h3>
                        <p className="text-slate-400">Ensure speed, security, and scalability.</p>
                    </div>
                    <Check className="ml-auto w-8 h-8 text-emerald-400" />
                </motion.div>

                <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="flex items-center gap-6 w-full max-w-4xl bg-white border border-slate-200 p-8 rounded-2xl">
                    <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center font-bold">2</div>
                    <div>
                        <h3 className="text-2xl font-bold text-slate-900">Confirm Full Scope (137 Pages)</h3>
                        <p className="text-slate-500">Authorize resource allocation for complete build.</p>
                    </div>
                    <Check className="ml-auto w-8 h-8 text-slate-300" />
                </motion.div>

            </div>
        </Slide>
    );
}
