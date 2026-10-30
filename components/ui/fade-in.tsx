"use client";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const FadeIn = ({
    children,
    className,
    delay = 0,
    direction = "up",
    fullWidth = false,
}: {
    children: React.ReactNode;
    className?: string;
    delay?: number;
    direction?: "up" | "down" | "left" | "right";
    fullWidth?: boolean;
}) => {
    return (
        <motion.div
            initial={{
                opacity: 0,
                y: direction === "up" ? 40 : direction === "down" ? -40 : 0,
                x: direction === "left" ? 40 : direction === "right" ? -40 : 0,
            }}
            whileInView={{
                opacity: 1,
                y: 0,
                x: 0,
            }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
                duration: 0.7,
                delay: delay,
                ease: [0.21, 0.47, 0.32, 0.98],
            }}
            className={cn(className, fullWidth && "w-full")}
        >
            {children}
        </motion.div>
    );
};
