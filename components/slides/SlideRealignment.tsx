"use client";

import { Slide } from "@/components/ui/Slide";
import { Check, X } from "lucide-react";

export function SlideRealignment() {
    return (
        <Slide className="justify-start pt-8 md:pt-12">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-12 md:mb-16 text-center tracking-tighter w-full shrink-0">
                Why Scope Integrity Matters
            </h2>

            <div className="flex-1 flex flex-col md:flex-row gap-8 w-full max-w-6xl items-center justify-center min-h-0">

                {/* Partial */}
                <div className="flex-1 bg-white border border-red-100 p-8 rounded-3xl opacity-60 grayscale hover:grayscale-0 transition-all">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center text-red-500">
                            <X className="w-6 h-6" />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-700">Partial Scope</h3>
                    </div>
                    <p className="text-slate-500 text-lg mb-4">
                        Leaving sections incomplete creates dead-ends for patients and lowers trust.
                    </p>
                </div>

                {/* Full */}
                <div className="flex-1 bg-white border-2 border-slate-900 shadow-xl p-8 rounded-3xl scale-105">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center text-white">
                            <Check className="w-6 h-6" />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900">Full Integrity</h3>
                    </div>
                    <p className="text-slate-600 text-lg font-medium mb-4">
                        A comprehensive, interconnected system where every specialty is represented.
                    </p>
                </div>

            </div>
        </Slide>
    );
}
