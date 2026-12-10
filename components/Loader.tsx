"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Loader() {
    const [isLoading, setIsLoading] = useState(true);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        document.body.style.overflow = "hidden";
        
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setTimeout(() => {
                        setIsLoading(false);
                        document.body.style.overflow = "auto";
                    }, 400);
                    return 100;
                }
                return prev + 15;
            });
        }, 100);

        return () => {
            clearInterval(interval);
            document.body.style.overflow = "auto";
        };
    }, []);

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    key="loader"
                    initial={{ y: 0 }}
                    exit={{ y: "-100%" }}
                    transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                    className="fixed inset-0 z-[100] bg-white dark:bg-[#020617] flex flex-col items-center justify-center overflow-hidden px-4"
                >
                    <div className="space-y-4 text-center w-full max-w-md mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="overflow-hidden"
                        >
                            <h1 className="text-xl sm:text-2xl md:text-4xl font-black text-purple-700 dark:text-purple-400 tracking-tighter uppercase truncate px-2">
                                SHARMIN AKTER REKA<span className="text-purple-500">.</span>
                            </h1>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                        >
                            <p className="text-muted-foreground tracking-[0.25em] font-black text-[8px] sm:text-[10px] uppercase text-black dark:text-gray-400">
                                Initializing Portfolio Experience
                            </p>
                        </motion.div>

                        <div className="w-48 sm:w-64 md:w-full max-w-sm mx-auto h-1 bg-purple-500/10 rounded-full mt-6 relative overflow-hidden">
                            <motion.div
                                className="absolute left-0 top-0 h-full bg-gradient-to-r from-purple-600 via-violet-500 to-indigo-600 rounded-full shadow-lg shadow-purple-500/30"
                                initial={{ width: "0%" }}
                                animate={{ width: `${progress}%` }}
                                transition={{ duration: 0.2, ease: "easeInOut" }}
                            />
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
