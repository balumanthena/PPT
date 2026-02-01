"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SlideProps {
    className?: string;
    sectionClassName?: string;
    children: React.ReactNode;
}

export function Slide({ className, sectionClassName, children }: SlideProps) {
    return (
        <section className={cn("h-screen w-full snap-center snap-always flex flex-col items-center justify-center p-8 md:p-32 relative overflow-hidden bg-gradient-to-b from-slate-50 to-white", sectionClassName)}>

            {/* Subtle Ambient Background Mesh */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-40">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-100/30 rounded-full blur-[100px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-100/30 rounded-full blur-[100px]" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                viewport={{ once: true, margin: "-10%" }}
                className={cn("w-full max-w-7xl mx-auto h-full flex flex-col justify-center relative z-10", className)}
            >
                {children}
            </motion.div>
        </section>
    );
}
