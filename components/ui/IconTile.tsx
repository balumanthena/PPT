"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface IconTileProps {
    icon: LucideIcon;
    label: string;
    delay?: number;
    className?: string;
    iconClassName?: string;
    textClassName?: string;
}

export function IconTile({ icon: Icon, label, delay = 0, className, iconClassName, textClassName }: IconTileProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
                "flex flex-col items-center justify-center bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100",
                className
            )}
        >
            <Icon className={cn("w-12 h-12 md:w-16 md:h-16 text-slate-900 mb-4 md:mb-6", iconClassName)} strokeWidth={1} />
            <span className={cn("text-xl md:text-2xl font-bold text-slate-800 text-center leading-tight", textClassName)}>
                {label}
            </span>
        </motion.div>
    );
}
