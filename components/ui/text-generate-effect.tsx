"use client";
import { useEffect } from "react";
import { motion, useAnimation } from "framer-motion";

export const TextGenerateEffect = ({
    words,
    className,
}: {
    words: string;
    className?: string;
}) => {
    const controls = useAnimation();
    const wordsArray = words.split(" ");

    useEffect(() => {
        controls.start((i) => ({
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            transition: { delay: i * 0.1, duration: 0.5 },
        }));
    }, [controls]);

    return (
        <div className={className}>
            <div className="mt-4">
                <div className="dark:text-white text-black leading-snug tracking-wide">
                    {wordsArray.map((word, idx) => {
                        return (
                            <motion.span
                                key={word + idx}
                                custom={idx}
                                initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                                animate={controls}
                                className="opacity-0 inline-block mr-2"
                            >
                                {word}
                            </motion.span>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};
