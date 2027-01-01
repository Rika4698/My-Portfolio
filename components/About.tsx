// /* eslint-disable react/no-unescaped-entities */
// "use client";

// import { User, Sparkles, Briefcase } from "lucide-react";
// import Image from "next/image";
// import { motion } from "framer-motion";

// export function About() {
//     return (
//         <section id="about" className="py-24 sm:py-32 px-4 sm:px-6 relative overflow-hidden">
//             <div className="max-w-7xl mx-auto">
//                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    
//                     {/* Image Block */}
//                     <motion.div 
//                         initial={{ opacity: 0, x: -40 }}
//                         whileInView={{ opacity: 1, x: 0 }}
//                         viewport={{ once: true, amount: 0.2 }}
//                         transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
//                         className="relative group mx-auto w-full max-w-md lg:max-w-none"
//                     >
//                         <div className="absolute -inset-4 bg-gradient-to-tr from-purple-600 to-indigo-600 rounded-[3rem] sm:rounded-[4rem] blur-[60px] opacity-15 dark:opacity-25 group-hover:opacity-35 transition-opacity duration-700 pointer-events-none" />

//                         <div className="relative aspect-square rounded-[2.5rem] sm:rounded-[3.5rem] overflow-hidden border border-black/10 dark:border-white/10 shadow-2xl bg-purple-500/5 backdrop-blur-sm">
//                             <Image
//                                 src="/profiles.png"
//                                 alt="About Sharmin Akter Reka"
//                                 fill
//                                 className="object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
//                                 sizes="(max-width: 768px) 100vw, 500px"
//                             />
//                         </div>

//                         {/* Experience Status Badge */}
//                         <motion.div 
//                             animate={{ y: [0, -6, 0] }}
//                             transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
//                             className="absolute -top-4 -left-2 sm:-top-6 sm:-left-6 p-3.5 sm:p-5 bg-white dark:bg-[#090d16] border border-black/10 dark:border-white/10 rounded-[1rem] shadow-2xl backdrop-blur-md z-20 animate-float"
//                         >
//                             <div className="flex items-center gap-3">
//                                 <div className="w-9 sm:w-11 h-9 sm:h-11 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-600 dark:text-purple-400">
//                                     <Briefcase size={20} />
//                                 </div>
//                                 <div>
//                                     <p className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-0.5">Experience</p>
//                                     <p className="text-xs sm:text-sm font-black uppercase text-foreground">3+ Months</p>
//                                 </div>
//                             </div>
//                         </motion.div>

//                         {/* Academy Status Badge */}
//                         <motion.div 
//                             animate={{ y: [0, 6, 0] }}
//                             transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
//                             className="absolute -bottom-6 -right-2 sm:-bottom-8 sm:-right-6 p-4 sm:p-6 bg-white dark:bg-[#090d16] border border-black/10 dark:border-white/10 rounded-[1rem] sm:rounded-[2.5rem] shadow-2xl backdrop-blur-md z-20 animate-float"
//                         >
//                             <div className="flex items-center gap-4">
//                                 <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-600 dark:text-purple-400">
//                                     <Sparkles size={22} />
//                                 </div>
//                                 <div>
//                                     <p className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-0.5">Academy</p>
//                                     <p className="text-xs sm:text-sm font-black uppercase text-foreground">B.Sc. in CSE</p>
//                                 </div>
//                             </div>
//                         </motion.div>
//                     </motion.div>

//                     {/* Text Block */}
//                     <motion.div 
//                         initial={{ opacity: 0, x: 40 }}
//                         whileInView={{ opacity: 1, x: 0 }}
//                         viewport={{ once: true, amount: 0.2 }}
//                         transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
//                         className="space-y-8 text-center lg:text-left"
//                     >
//                         <div className="space-y-6">
//                             <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full border border-purple-500/20 bg-white/50 dark:bg-white/5 shadow-sm text-purple-600 dark:text-purple-400 text-[10px] font-black uppercase tracking-[0.2em] mx-auto lg:mx-0">
//                                 <User size={14} /> The Journey
//                             </div>
                            
//                             <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[0.95] font-black tracking-tighter uppercase bg-clip-text text-transparent bg-gradient-to-b from-black to-black/20  dark:from-white dark:to-white/20">
//                                 About <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-purple-400 dark:to-blue-400">Me.</span>
//                             </h2>

//                             <p className="text-base sm:text-lg text-muted-foreground leading-relaxed font-semibold">
//                                 I'm Sharmin Akter Reka, a passionate Web Developer with 3+ months of hands-on professional web development experience. I specialize in React, Next.js, and modern MERN stack technologies to build responsive, scalable, and high-performance digital solutions. I enjoy solving real-world problems through clean code, modern UX design, and continuous learning.
//                             </p>
//                         </div>

//                         {/* Cards Grid */}
//                         <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
//                             <motion.div 
//                                 whileHover={{ y: -4, scale: 1.02 }}
//                                 transition={{ duration: 0.3 }}
//                                 className="group p-5 sm:p-6 rounded-[2rem] bg-secondary/30 dark:bg-white/[0.03] border border-black/5 dark:border-white/10 hover:border-purple-500/40 transition-colors shadow-lg shadow-purple-500/5 text-left"
//                             >
//                                 <h3 className="font-black text-[10px] uppercase tracking-[0.3em] text-purple-600 dark:text-purple-400 mb-3 border-b border-black/5 dark:border-white/10 pb-2.5">Experience</h3>
//                                 <ul className="space-y-3">
//                                     <li className="flex items-start gap-2.5">
//                                         <div className="w-2.5 h-2.5 rounded-full bg-purple-600 mt-1 flex-shrink-0 shadow-lg shadow-purple-600/40" />
//                                         <div>
//                                             <p className="text-xs font-black uppercase tracking-wider text-foreground">3+ Months</p>
//                                             <p className="text-[10px] font-bold text-muted-foreground mt-0.5">SM Technology</p>
//                                         </div>
//                                     </li>
//                                 </ul>
//                             </motion.div>

//                             <motion.div 
//                                 whileHover={{ y: -4, scale: 1.02 }}
//                                 transition={{ duration: 0.3 }}
//                                 className="group p-5 sm:p-6 rounded-[2rem] bg-secondary/30 dark:bg-white/[0.03] border border-black/5 dark:border-white/10 hover:border-purple-500/40 transition-colors shadow-lg shadow-purple-500/5 text-left"
//                             >
//                                 <h3 className="font-black text-[10px] uppercase tracking-[0.3em] text-purple-600 dark:text-purple-400 mb-3 border-b border-black/5 dark:border-white/10 pb-2.5">Background</h3>
//                                 <ul className="space-y-3">
//                                     <li className="flex items-start gap-2.5">
//                                         <div className="w-2.5 h-2.5 rounded-full bg-purple-600 mt-1 flex-shrink-0 shadow-lg shadow-purple-600/40" />
//                                         <div>
//                                             <p className="text-xs font-black uppercase tracking-wider text-foreground">ISTT, Dhaka</p>
//                                             <p className="text-[10px] font-bold text-muted-foreground mt-0.5">B.Sc in CSE (2019-2025)</p>
//                                         </div>
//                                     </li>
//                                 </ul>
//                             </motion.div>

//                             <motion.div 
//                                 whileHover={{ y: -4, scale: 1.02 }}
//                                 transition={{ duration: 0.3 }}
//                                 className="group p-5 sm:p-6 rounded-[2rem] bg-secondary/30 dark:bg-white/[0.03] border border-black/5 dark:border-white/10 hover:border-purple-500/40 transition-colors shadow-lg shadow-purple-500/5 text-left"
//                             >
//                                 <h3 className="font-black text-[10px] uppercase tracking-[0.3em] text-purple-600 dark:text-purple-400 mb-3 border-b border-black/5 dark:border-white/10 pb-2.5">Languages</h3>
//                                 <ul className="space-y-2">
//                                     <li className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-foreground">
//                                         <div className="w-2 h-2 rounded-full bg-purple-600 flex-shrink-0 shadow-lg shadow-purple-600/40" />
//                                         Bangla (Native)
//                                     </li>
//                                     <li className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-foreground">
//                                         <div className="w-2 h-2 rounded-full bg-purple-600 flex-shrink-0 shadow-lg shadow-purple-600/40" />
//                                         English (Fluent)
//                                     </li>
//                                 </ul>
//                             </motion.div>
//                         </div>
//                     </motion.div>

//                 </div>
//             </div>
//         </section>
//     );
// }




"use client";

import React from "react";
import { User, Sparkles, Briefcase, GraduationCap, Languages, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

export function About() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section
            id="about"
            className="py-24 sm:py-32 px-4 sm:px-6 relative overflow-hidden"
        >
            {/* 3D Perspective Grid & Ambient Lighting */}
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(to_right,rgba(37,99,235,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(37,99,235,0.035)_1px,transparent_1px)] bg-[size:52px_52px] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_50%,#000_35%,transparent_100%)] pointer-events-none -z-10"
            />
            <div className="absolute top-1/3 left-0 w-80 h-80 bg-blue-600/10 dark:bg-blue-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />
            <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-sky-500/10 dark:bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                    {/* ── Left Column: 3D Orbital Portrait Medallion (No Card Box) ── */}
                    <motion.div
                        initial={{ opacity: 0, x: -36 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        className="lg:col-span-5 flex justify-center items-center px-4 sm:px-8"
                    >
                        <motion.div
                            animate={shouldReduceMotion ? undefined : { y: [0, -8, 0] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                            className="relative w-full max-w-[290px] sm:max-w-[360px] lg:max-w-[390px] aspect-square mx-auto will-change-transform"
                        >
                            {/* Back Layer: Aurora Halo & 3D Orbit Rings (decorative, not a card) */}
                        <div
                            aria-hidden="true"
                            className="absolute -inset-6 rounded-full bg-gradient-to-tr from-blue-600/25 via-sky-500/20 to-cyan-400/20 blur-[65px] pointer-events-none z-0"
                        />
                        <div
                            aria-hidden="true"
                            className="absolute -inset-5 sm:-inset-7 pointer-events-none z-0 [perspective:900px]"
                        >
                            {[
                                { tilt: 72, duration: 22, reverse: false, dot: "bg-sky-300", inset: "inset-0" },
                                { tilt: 72, duration: 30, reverse: true, dot: "bg-cyan-300", inset: "inset-6 sm:inset-8" },
                            ].map((ring, i) => (
                                <motion.div
                                    key={i}
                                    className={`absolute ${ring.inset} rounded-full border border-sky-500/30 dark:border-sky-400/30`}
                                    style={{ rotateX: ring.tilt }}
                                    animate={shouldReduceMotion ? undefined : { rotateZ: ring.reverse ? -360 : 360 }}
                                    transition={{ duration: ring.duration, repeat: Infinity, ease: "linear" }}
                                >
                                    <span
                                        className={`absolute -top-[3px] left-1/2 h-2 w-2 -translate-x-1/2 rounded-full ${ring.dot} shadow-[0_0_12px_rgba(56,189,248,0.95)]`}
                                    />
                                </motion.div>
                            ))}
                        </div>

                            {/* Circular Gradient-Ring Portrait */}
                            <div className="relative w-full h-full rounded-full p-[3px] bg-gradient-to-br from-blue-600 via-sky-500 to-cyan-500 shadow-[0_24px_60px_-15px_rgba(37,99,235,0.45)]">
                                <div className="relative w-full h-full rounded-full overflow-hidden bg-slate-100 dark:bg-[#070b14] group">
                                    <Image
                                        src="/profiles.png"
                                        alt="About Sharmin Akter Reka"
                                        fill
                                        className="object-cover object-top grayscale-[12%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                                        sizes="(max-width: 640px) 290px, (max-width: 1024px) 360px, 390px"
                                    />
                                </div>
                            </div>

                            {/* Floating Pill 1: Experience (Top-Right Perimeter) */}
                            <motion.div
                                animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
                                transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute top-2 -right-3 sm:top-4 sm:-right-6 z-20 flex items-center gap-2.5 pl-2 pr-3.5 sm:pr-4 py-1.5 sm:py-2 rounded-full bg-white/95 dark:bg-[#090d16]/95 border border-blue-500/35 shadow-[0_16px_36px_-10px_rgba(37,99,235,0.38)] backdrop-blur-xl"
                            >
                                <span className="flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-md flex-shrink-0">
                                    <Briefcase size={15} />
                                </span>
                                <div className="leading-tight">
                                    <p className="text-[8px] sm:text-[9px] font-black uppercase tracking-[0.2em] text-blue-600 dark:text-sky-400">
                                        Experience
                                    </p>
                                    <p className="text-[10px] sm:text-xs font-black text-slate-900 dark:text-white whitespace-nowrap">
                                        3+ Months
                                    </p>
                                </div>
                            </motion.div>

                            {/* Floating Pill 2: Academic Degree (Bottom-Left Perimeter) */}
                            <motion.div
                                animate={shouldReduceMotion ? undefined : { y: [0, 6, 0] }}
                                transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                                className="absolute bottom-2 -left-3 sm:bottom-5 sm:-left-6 z-20 flex items-center gap-2.5 pl-2 pr-3.5 sm:pr-4 py-1.5 sm:py-2 rounded-full bg-white/95 dark:bg-[#090d16]/95 border border-sky-500/35 shadow-[0_16px_36px_-10px_rgba(14,165,233,0.38)] backdrop-blur-xl"
                            >
                                <span className="flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-md flex-shrink-0">
                                    <Sparkles size={15} />
                                </span>
                                <div className="leading-tight">
                                    <p className="text-[8px] sm:text-[9px] font-black uppercase tracking-[0.2em] text-sky-600 dark:text-sky-400">
                                        Academy
                                    </p>
                                    <p className="text-[10px] sm:text-xs font-black text-slate-900 dark:text-white whitespace-nowrap">
                                        B.Sc. in CSE
                                    </p>
                                </div>
                            </motion.div>
                        </motion.div>
                    </motion.div>

                    {/* ── Right Column: Open Editorial Story & Non-Card Credentials ── */}
                    <motion.div
                        initial={{ opacity: 0, x: 36 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        className="lg:col-span-7 space-y-8 text-center lg:text-left"
                    >
                        <div className="space-y-5">
                            <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full border border-blue-500/25 bg-white/80 dark:bg-white/5 shadow-sm text-blue-600 dark:text-sky-400 text-[10px] font-black uppercase tracking-[0.25em] mx-auto lg:mx-0 backdrop-blur-md">
                                <User size={14} /> The Journey
                            </div>

                            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[0.95] font-black tracking-tighter uppercase bg-clip-text text-transparent bg-gradient-to-b from-slate-900 to-slate-900/35 dark:from-white dark:to-white/25">
                                About{" "}
                                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-300">
                                    Me.
                                </span>
                            </h2>

                            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-semibold max-w-2xl mx-auto lg:mx-0">
                                I&apos;m Sharmin Akter Reka, a passionate Web Developer with 3+ months of hands-on professional web development experience. I specialize in React, Next.js, and modern MERN stack technologies to build responsive, scalable, and high-performance digital solutions. I enjoy solving real-world problems through clean code, modern UX design, and continuous learning.
                            </p>
                        </div>

                        {/* Open Architectural Hairline Highlights (Zero Card Boxes) */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 pt-6 border-t border-black/10 dark:border-white/10 text-left [perspective:900px]">
                            {[
                                {
                                    icon: Briefcase,
                                    label: "Experience",
                                    primary: "3+ Months",
                                    secondary: "SM Technology",
                                    accent: "text-blue-600 dark:text-sky-400",
                                },
                                {
                                    icon: GraduationCap,
                                    label: "Background",
                                    primary: "ISTT, Dhaka",
                                    secondary: "B.Sc in CSE (2019–2025)",
                                    accent: "text-sky-600 dark:text-blue-400",
                                },
                                {
                                    icon: Languages,
                                    label: "Languages",
                                    primary: "Bangla (Native)",
                                    secondary: "English (Fluent)",
                                    accent: "text-emerald-600 dark:text-emerald-400",
                                },
                            ].map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={
                                        shouldReduceMotion
                                            ? { opacity: 0 }
                                            : { opacity: 0, y: 18 }
                                    }
                                    whileInView={
                                        shouldReduceMotion
                                            ? { opacity: 1 }
                                            : { opacity: 1, y: 0 }
                                    }
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                                    whileHover={
                                        shouldReduceMotion
                                            ? undefined
                                            : { y: -4 }
                                    }
                                    className="space-y-2.5 pl-4 border-l-2 border-blue-500/35 hover:border-blue-600 transition-colors will-change-transform"
                                >
                                    <div className="flex items-center gap-2">
                                        <item.icon size={15} className={item.accent} />
                                        <h3
                                            className={`font-black text-[10px] uppercase tracking-[0.28em] ${item.accent}`}
                                        >
                                            {item.label}
                                        </h3>
                                    </div>
                                    <div>
                                        <p className="text-sm sm:text-base font-black  text-slate-900 dark:text-white">
                                            {item.primary}
                                        </p>
                                        <p className="text-xs font-bold text-slate-600 dark:text-slate-400 mt-0.5">
                                            {item.secondary}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Recruiter Quick Action */}
                        <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                            <motion.a
                                whileHover={{ scale: 1.04, y: -2 }}
                                whileTap={{ scale: 0.96 }}
                                href="#contact"
                                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-xs font-black uppercase tracking-widest shadow-[0_12px_28px_-8px_rgba(37,99,235,0.5)]"
                            >
                                Hire / Contact Me
                                <ArrowUpRight size={15} />
                            </motion.a>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
