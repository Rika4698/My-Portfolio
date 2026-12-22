"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const STARS = [
    { top: "10%", left: "14%", size: 2, delay: "0s" },
    { top: "18%", left: "82%", size: 2.5, delay: "0.4s" },
    { top: "28%", left: "8%", size: 1.5, delay: "0.8s" },
    { top: "36%", left: "92%", size: 2, delay: "0.2s" },
    { top: "62%", left: "12%", size: 2, delay: "0.6s" },
    { top: "72%", left: "88%", size: 1.5, delay: "1s" },
    { top: "16%", left: "48%", size: 1.5, delay: "0.5s" },
    { top: "84%", left: "32%", size: 2, delay: "0.3s" },
    { top: "56%", left: "74%", size: 1.5, delay: "0.7s" },
    { top: "88%", left: "64%", size: 2, delay: "0.9s" },
    { top: "44%", left: "22%", size: 1, delay: "1.2s" },
    { top: "8%", left: "66%", size: 1.5, delay: "1.4s" },
];

// Each ring is tilted in 3D and spins in its own plane; the dot is a tiny "satellite".
const RINGS = [
    { scale: 0.6, duration: 9, reverse: false, dot: "bg-sky-300" },
    { scale: 0.82, duration: 14, reverse: true, dot: "bg-cyan-300" },
    { scale: 1, duration: 20, reverse: false, dot: "bg-blue-300" },
];

function getStatus(progress: number) {
    if (progress < 30) return "Initializing orbit";
    if (progress < 65) return "Loading projects & craft";
    if (progress < 100) return "Finalizing telemetry";
    return "Ready for launch";
}

export function Loader() {
    const [progress, setProgress] = useState(0);
    const [done, setDone] = useState(false);
    const reduceMotion = useReducedMotion();
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

    // Drive the progress counter and lock page scroll while loading.
    useEffect(() => {
        document.body.style.overflow = "hidden";
        intervalRef.current = setInterval(() => {
            setProgress((prev) =>
                Math.min(prev + (reduceMotion ? 34 : Math.floor(Math.random() * 9) + 7), 100)
            );
        }, 90);

        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
            document.body.style.overflow = "";
        };
    }, [reduceMotion]);

    // Once complete: stop the counter, wait a beat, then reveal the site.
    useEffect(() => {
        if (progress < 100) return;
        if (intervalRef.current) clearInterval(intervalRef.current);
        const timeout = setTimeout(() => {
            setDone(true);
            document.body.style.overflow = "";
        }, 520);
        return () => clearTimeout(timeout);
    }, [progress]);

    return (
        <AnimatePresence>
            {!done && (
                <motion.div
                    key="loader"
                    role="status"
                    aria-live="polite"
                    aria-label={`Loading portfolio, ${progress}%`}
                    initial={{ opacity: 1 }}
                    exit={
                        reduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, scale: 1.12, filter: "blur(10px)" }
                    }
                    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                    className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#020617] text-white"
                >
                    {/* Deep-space atmosphere */}
                    <div
                        aria-hidden="true"
                        className="absolute inset-0"
                        style={{
                            background:
                                "radial-gradient(ellipse 60% 45% at 50% 38%, rgba(37,99,235,0.28), transparent 70%), radial-gradient(ellipse 50% 40% at 80% 85%, rgba(6,182,212,0.16), transparent 70%), radial-gradient(ellipse 45% 35% at 12% 80%, rgba(30,64,175,0.22), transparent 70%), linear-gradient(180deg,#020617 0%,#030a1f 55%,#020617 100%)",
                        }}
                    />
                    <div aria-hidden="true" className="space-grid absolute inset-0 opacity-70" />

                    {STARS.map((star, i) => (
                        <span
                            key={i}
                            aria-hidden="true"
                            className="space-twinkle absolute rounded-full bg-sky-100 shadow-[0_0_8px_rgba(56,189,248,0.85)]"
                            style={{
                                top: star.top,
                                left: star.left,
                                width: star.size,
                                height: star.size,
                                animationDelay: star.delay,
                            }}
                        />
                    ))}

                    <div className="relative z-10 flex w-full max-w-sm flex-col items-center px-6 text-center">
                        {/* 3D orbital scene */}
                        <div
                            className="relative mb-10 flex h-[210px] w-[210px] items-center justify-center sm:h-[240px] sm:w-[240px]"
                            style={{ perspective: 800 }}
                        >
                            <div
                                aria-hidden="true"
                                className="absolute h-40 w-40 rounded-full bg-blue-500/30 blur-[60px]"
                            />

                            {RINGS.map((ring, i) => (
                                <motion.div
                                    key={i}
                                    aria-hidden="true"
                                    className="absolute h-full w-full rounded-full border border-sky-400/40"
                                    style={{ rotateX: 74, scale: ring.scale }}
                                    animate={reduceMotion ? undefined : { rotateZ: ring.reverse ? -360 : 360 }}
                                    transition={{ duration: ring.duration, repeat: Infinity, ease: "linear" }}
                                >
                                    <span
                                        className={`absolute -top-[3px] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full ${ring.dot} shadow-[0_0_10px_rgba(125,211,252,0.95)]`}
                                    />
                                </motion.div>
                            ))}

                            {/* Glowing core with initials */}
                            <motion.div
                                animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
                                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                                className="relative flex h-[84px] w-[84px] items-center justify-center rounded-full p-[2px] shadow-[0_0_40px_rgba(56,189,248,0.55)]"
                                style={{
                                    background:
                                        "conic-gradient(from 210deg, #38bdf8, #2563eb, #06b6d4, #38bdf8)",
                                }}
                            >
                                <span className="pulse-ring absolute inset-0 rounded-full border border-sky-300/50" />
                                <div className="flex h-full w-full items-center justify-center rounded-full bg-[radial-gradient(circle_at_30%_25%,#1d4ed8,#0b1535_70%)]">
                                    <span className="bg-gradient-to-br from-sky-200 to-cyan-300 bg-clip-text text-2xl font-black tracking-tight text-transparent">
                                        SR
                                    </span>
                                </div>
                            </motion.div>
                        </div>

                        <p className="mb-1 text-[10px] font-black uppercase tracking-[0.4em] text-sky-300/80">
                            Sharmin Akter Reka
                        </p>
                        <p className="mb-8 text-xs font-semibold text-slate-400">
                            Full-Stack &amp; Front-End Developer
                        </p>

                        {/* Counter */}
                        <div className="mb-4 flex items-baseline gap-1 font-mono tabular-nums">
                            <span className="bg-gradient-to-b from-white to-sky-200 bg-clip-text text-5xl font-black text-transparent sm:text-6xl">
                                {progress}
                            </span>
                            <span className="text-lg font-bold text-sky-400">%</span>
                        </div>

                        {/* Progress bar */}
                        <div
                            role="progressbar"
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-valuenow={progress}
                            className="relative h-1.5 w-full max-w-[260px] overflow-hidden rounded-full bg-white/10"
                        >
                            <motion.div
                                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-blue-600 via-sky-400 to-cyan-300 shadow-[0_0_14px_rgba(56,189,248,0.8)]"
                                animate={{ width: `${progress}%` }}
                                transition={{ duration: 0.2, ease: "easeOut" }}
                            />
                        </div>

                        <p className="mt-5 h-4 text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">
                            {getStatus(progress)}
                        </p>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
