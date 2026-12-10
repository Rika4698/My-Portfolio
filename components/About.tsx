/* eslint-disable react/no-unescaped-entities */
"use client";

import { User, Sparkles, Briefcase } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

export function About() {
    return (
        <section id="about" className="py-24 sm:py-32 px-4 sm:px-6 relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    
                    {/* Image Block */}
                    <motion.div 
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        className="relative group mx-auto w-full max-w-md lg:max-w-none"
                    >
                        <div className="absolute -inset-4 bg-gradient-to-tr from-purple-600 to-indigo-600 rounded-[3rem] sm:rounded-[4rem] blur-[60px] opacity-15 dark:opacity-25 group-hover:opacity-35 transition-opacity duration-700 pointer-events-none" />

                        <div className="relative aspect-square rounded-[2.5rem] sm:rounded-[3.5rem] overflow-hidden border border-black/10 dark:border-white/10 shadow-2xl bg-purple-500/5 backdrop-blur-sm">
                            <Image
                                src="https://i.ibb.co.com/60xWLW5r/profiles.png"
                                alt="About Sharmin Akter Reka"
                                fill
                                className="object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                                sizes="(max-width: 768px) 100vw, 500px"
                            />
                        </div>

                        {/* Experience Status Badge */}
                        <motion.div 
                            animate={{ y: [0, -6, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                            className="absolute -top-4 -left-2 sm:-top-6 sm:-left-6 p-3.5 sm:p-5 bg-white dark:bg-[#090d16] border border-black/10 dark:border-white/10 rounded-[1rem] shadow-2xl backdrop-blur-md z-20 animate-float"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-9 sm:w-11 h-9 sm:h-11 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-600 dark:text-purple-400">
                                    <Briefcase size={20} />
                                </div>
                                <div>
                                    <p className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-0.5">Experience</p>
                                    <p className="text-xs sm:text-sm font-black uppercase text-foreground">3+ Months</p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Academy Status Badge */}
                        <motion.div 
                            animate={{ y: [0, 6, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -bottom-6 -right-2 sm:-bottom-8 sm:-right-6 p-4 sm:p-6 bg-white dark:bg-[#090d16] border border-black/10 dark:border-white/10 rounded-[1rem] sm:rounded-[2.5rem] shadow-2xl backdrop-blur-md z-20 animate-float"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-600 dark:text-purple-400">
                                    <Sparkles size={22} />
                                </div>
                                <div>
                                    <p className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-0.5">Academy</p>
                                    <p className="text-xs sm:text-sm font-black uppercase text-foreground">B.Sc. in CSE</p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Text Block */}
                    <motion.div 
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        className="space-y-8 text-center lg:text-left"
                    >
                        <div className="space-y-6">
                            <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full border border-purple-500/20 bg-white/50 dark:bg-white/5 shadow-sm text-purple-600 dark:text-purple-400 text-[10px] font-black uppercase tracking-[0.2em] mx-auto lg:mx-0">
                                <User size={14} /> The Journey
                            </div>
                            
                            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[0.95] font-black tracking-tighter uppercase bg-clip-text text-transparent bg-gradient-to-b from-black to-black/20  dark:from-white dark:to-white/20">
                                About <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-purple-400 dark:to-blue-400">Me.</span>
                            </h2>

                            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed font-semibold">
                                I'm Sharmin Akter Reka, a passionate Web Developer with 3+ months of hands-on professional web development experience. I specialize in React, Next.js, and modern MERN stack technologies to build responsive, scalable, and high-performance digital solutions. I enjoy solving real-world problems through clean code, modern UX design, and continuous learning.
                            </p>
                        </div>

                        {/* Cards Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                            <motion.div 
                                whileHover={{ y: -4, scale: 1.02 }}
                                transition={{ duration: 0.3 }}
                                className="group p-5 sm:p-6 rounded-[2rem] bg-secondary/30 dark:bg-white/[0.03] border border-black/5 dark:border-white/10 hover:border-purple-500/40 transition-colors shadow-lg shadow-purple-500/5 text-left"
                            >
                                <h3 className="font-black text-[10px] uppercase tracking-[0.3em] text-purple-600 dark:text-purple-400 mb-3 border-b border-black/5 dark:border-white/10 pb-2.5">Experience</h3>
                                <ul className="space-y-3">
                                    <li className="flex items-start gap-2.5">
                                        <div className="w-2.5 h-2.5 rounded-full bg-purple-600 mt-1 flex-shrink-0 shadow-lg shadow-purple-600/40" />
                                        <div>
                                            <p className="text-xs font-black uppercase tracking-wider text-foreground">3+ Months</p>
                                            <p className="text-[10px] font-bold text-muted-foreground mt-0.5">SM Technology</p>
                                        </div>
                                    </li>
                                </ul>
                            </motion.div>

                            <motion.div 
                                whileHover={{ y: -4, scale: 1.02 }}
                                transition={{ duration: 0.3 }}
                                className="group p-5 sm:p-6 rounded-[2rem] bg-secondary/30 dark:bg-white/[0.03] border border-black/5 dark:border-white/10 hover:border-purple-500/40 transition-colors shadow-lg shadow-purple-500/5 text-left"
                            >
                                <h3 className="font-black text-[10px] uppercase tracking-[0.3em] text-purple-600 dark:text-purple-400 mb-3 border-b border-black/5 dark:border-white/10 pb-2.5">Background</h3>
                                <ul className="space-y-3">
                                    <li className="flex items-start gap-2.5">
                                        <div className="w-2.5 h-2.5 rounded-full bg-purple-600 mt-1 flex-shrink-0 shadow-lg shadow-purple-600/40" />
                                        <div>
                                            <p className="text-xs font-black uppercase tracking-wider text-foreground">ISTT, Dhaka</p>
                                            <p className="text-[10px] font-bold text-muted-foreground mt-0.5">B.Sc in CSE (2019-2025)</p>
                                        </div>
                                    </li>
                                </ul>
                            </motion.div>

                            <motion.div 
                                whileHover={{ y: -4, scale: 1.02 }}
                                transition={{ duration: 0.3 }}
                                className="group p-5 sm:p-6 rounded-[2rem] bg-secondary/30 dark:bg-white/[0.03] border border-black/5 dark:border-white/10 hover:border-purple-500/40 transition-colors shadow-lg shadow-purple-500/5 text-left"
                            >
                                <h3 className="font-black text-[10px] uppercase tracking-[0.3em] text-purple-600 dark:text-purple-400 mb-3 border-b border-black/5 dark:border-white/10 pb-2.5">Languages</h3>
                                <ul className="space-y-2">
                                    <li className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-foreground">
                                        <div className="w-2 h-2 rounded-full bg-purple-600 flex-shrink-0 shadow-lg shadow-purple-600/40" />
                                        Bangla (Native)
                                    </li>
                                    <li className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-foreground">
                                        <div className="w-2 h-2 rounded-full bg-purple-600 flex-shrink-0 shadow-lg shadow-purple-600/40" />
                                        English (Fluent)
                                    </li>
                                </ul>
                            </motion.div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}


