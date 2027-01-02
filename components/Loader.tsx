"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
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

const STAGES = [
    "Initializing orbit",
    "Loading projects & craft",
    "Finalizing telemetry",
    "Ready for launch",
];

export function Loader() {
    const [done, setDone] = useState(false);
    const reduceMotion = useReducedMotion();
    const barRef = useRef<HTMLDivElement>(null);

    // Wait for the CSS progress bar to finish (it may already have), then reveal the site.
    useEffect(() => {
        let cancelled = false;
        let timeout: ReturnType<typeof setTimeout> | undefined;
        const animations = barRef.current?.getAnimations() ?? [];

        Promise.all(animations.map((a) => a.finished))
            .then(() => {
                if (!cancelled) timeout = setTimeout(() => setDone(true), 100);
            })
            .catch(() => {});

        return () => {
            cancelled = true;
            clearTimeout(timeout);
        };
    }, []);

    return (
        <AnimatePresence>
            {!done && (
                <motion.div
                    key="loader"
                    role="status"
                    aria-label="Loading portfolio"
                    exit={
                        reduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, scale: 1.04 }
                    }
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="loader-root fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#020617] text-white"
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

                    <div className="relative z-10 flex w-full max-w-xl flex-col items-center px-6 text-center">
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
                                <div
                                    key={i}
                                    aria-hidden="true"
                                    className="loader-ring absolute h-full w-full rounded-full border border-sky-400/40"
                                    style={{
                                        "--s": ring.scale,
                                        animationDuration: `${ring.duration}s`,
                                        animationDirection: ring.reverse ? "reverse" : "normal",
                                    } as CSSProperties}
                                >
                                    <span
                                        className={`absolute -top-[3px] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full ${ring.dot} shadow-[0_0_10px_rgba(125,211,252,0.95)]`}
                                    />
                                </div>
                            ))}

                            {/* Glowing core with initials */}
                            <div
                                className="loader-float relative flex h-[84px] w-[84px] items-center justify-center rounded-full p-[2px] shadow-[0_0_40px_rgba(56,189,248,0.55)]"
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
                            </div>
                        </div>

                         {/* 3D Typography Reveal */}
                        <div className="space-y-3 [perspective:900px]">
                            <motion.h1
                                
                            
                                className="text-2xl sm:text-4xl md:text-[2.6rem] font-black tracking-tight uppercase bg-clip-text text-transparent bg-gradient-to-r from-blue-700 via-sky-500 to-cyan-500 dark:from-white dark:via-sky-200 dark:to-cyan-300"
                            >
                                Sharmin Akter Reka
                                <span className="text-blue-600 dark:text-sky-400">.</span>
                            </motion.h1>

                            <motion.p
                              
                                className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.28em] text-slate-600 dark:text-sky-200/70"
                            >
                                Full-Stack Developer &bull; Next.js &amp; MERN
                            </motion.p>
                        </div>

                        {/* <p className="mb-1 text-[10px] font-black uppercase tracking-[0.4em] text-sky-300/80">
                            Sharmin Akter Reka
                        </p>
                        <p className="mb-8 text-xs font-semibold text-slate-400">
                            Full-Stack &amp; Front-End Developer
                        </p> */}

                        {/* Counter */}
                        <div aria-hidden="true" className="mb-4 mt-9 flex items-baseline gap-1 font-mono tabular-nums">
                            <span className="loader-count text-5xl font-black text-sky-100 sm:text-6xl" />
                            <span className="text-lg font-bold text-sky-400">%</span>
                        </div>

                        {/* Progress bar */}
                        <div
                            aria-hidden="true"
                            className="relative h-1.5 w-full max-w-[260px] overflow-hidden rounded-full bg-white/10"
                        >
                            <div
                                ref={barRef}
                                className="loader-bar absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 via-sky-400 to-cyan-300 shadow-[0_0_14px_rgba(56,189,248,0.8)]"
                            />
                        </div>

                        <p aria-hidden="true" className="relative mt-5 h-4 w-full text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">
                            {STAGES.map((label, i) => (
                                <span key={label} className="loader-stage" style={{ animationName: `loader-s${i + 1}` }}>
                                    {label}
                                </span>
                            ))}
                        </p>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}