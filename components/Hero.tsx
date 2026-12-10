"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Github, Linkedin, Mail, Sparkles, Briefcase } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

const TYPE_ROLES = [
    "Full-Stack Developer",
    "Front-End Developer",
    "MERN Stack Developer",
    "Junior Web Developer"
];

const HackerRankIcon = ({ size = 22 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 0c1.285 0 9.75 4.886 10.392 6 .645 1.115.645 11.885 0 13S13.287 24 12 24C10.712 24 2.25 19.114 1.608 18 .963 16.885.963 6.115 1.608 5S10.715 0 12 0zm2.295 6.799c-.141 0-.258.115-.258.258v3.875H9.963V6.908h.701c.141 0 .258-.115.258-.258 0-.094-.05-.172-.124-.218L9.356 5.126a.259.259 0 0 0-.131-.037c-.141 0-.258.115-.258.258v.258H7.505c-.141 0-.258.115-.258.258v12.276c0 .141.115.258.258.258H8.967v.258c0 .141.115.258.258.258.047 0 .09-.013.128-.036l1.441-1.311a.256.256 0 0 0 .127-.222c0-.141-.115-.258-.258-.258h-.7v-3.875h4.074v3.746h-.701c-.141 0-.258.115-.258.258 0 .094.05.172.124.218l1.441 1.311c.038.023.081.036.128.036.141 0 .258-.115.258-.258v-.258h1.463c.141 0 .258-.115.258-.258V5.863c0-.141-.115-.258-.258-.258h-1.463v-.258c0-.141-.115-.258-.258-.258-.047 0-.09.013-.128.036L14.42 6.436a.256.256 0 0 0-.124.105.256.256 0 0 0-.001.258z" />
    </svg>
);

const VW = 500;
const VH = 540;

const BLOB_BORDER = "M 250 22 C 360 10, 468 80, 474 200 C 480 310, 430 420, 336 474 C 292 498, 248 506, 210 494 C 150 474, 66 416, 34 318 C 6 230, 24 110, 108 56 C 148 32, 196 26, 250 22 Z";

export function Hero() {
    const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
    const [displayText, setDisplayText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const timeout = setTimeout(() => {
            const currentRole = TYPE_ROLES[currentRoleIndex];
            if (!isDeleting) {
                setDisplayText(currentRole.substring(0, displayText.length + 1));
                if (displayText.length === currentRole.length) setTimeout(() => setIsDeleting(true), 1600);
            } else {
                setDisplayText(currentRole.substring(0, displayText.length - 1));
                if (displayText.length === 0) {
                    setIsDeleting(false);
                    setCurrentRoleIndex((p) => (p + 1) % TYPE_ROLES.length);
                }
            }
        }, isDeleting ? 40 : 80);
        return () => clearTimeout(timeout);
    }, [displayText, isDeleting, currentRoleIndex]);

    return (
        <section
            id="/"
            className="min-h-screen flex flex-col justify-center px-4 sm:px-6 relative overflow-hidden pt-24 pb-16"
        >
            {/* Background glowing blurred circles */}
            <div className="absolute top-1/4 left-1/4 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-purple-600/10 dark:bg-purple-500/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-[300px] sm:w-[450px] h-[300px] sm:h-[450px] bg-indigo-600/10 dark:bg-blue-500/10 rounded-full blur-[120px] -z-10 pointer-events-none" />

            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center w-full relative z-10">

                {/* ── Text Content ── */}
                <motion.div 
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-8 order-2 lg:order-1 text-center lg:text-left"
                >
                    <motion.div 
                        initial={{ opacity: 0, y: -15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/20 bg-white/60 dark:bg-white/5 backdrop-blur-md shadow-lg shadow-purple-500/5 text-purple-600 dark:text-purple-400 text-[10px] sm:text-[11px] font-black uppercase tracking-[0.2em] mx-auto lg:mx-0"
                    >
                        <Sparkles size={14} className="animate-pulse text-purple-500" /> Available for New Projects
                    </motion.div>

                    <div className="space-y-4">
                        <div className="overflow-hidden">
                            <h1 className="text-4xl sm:text-6xl md:text-7xl xl:text-8xl font-black tracking-tighter leading-[0.9] uppercase">
                                <motion.span 
                                    initial={{ y: 50, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.3, duration: 0.7, ease: "easeOut" }}
                                    className="block"
                                >
                                    SHARMIN
                                </motion.span>
                                <motion.span 
                                    initial={{ y: 50, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.45, duration: 0.7, ease: "easeOut" }}
                                    className="block bg-clip-text text-transparent bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 dark:from-purple-400 dark:to-blue-400"
                                >
                                    AKTER REKA
                                </motion.span>
                            </h1>
                        </div>

                        <div className="h-10 sm:h-12 flex items-center justify-center lg:justify-start">
                            <p className="text-base sm:text-xl md:text-2xl lg:text-3xl text-purple-600 dark:text-purple-400 font-extrabold uppercase tracking-widest font-mono">
                                {displayText}<span className="animate-blink border-r-4 border-current ml-1" />
                            </p>
                        </div>

                        <motion.p 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6, duration: 0.7 }}
                            className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed font-semibold"
                        >
                            From concept to code — I design and build digital products people love to use.
                        </motion.p>
                    </div>

                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.75, duration: 0.7 }}
                        className="flex flex-wrap justify-center lg:justify-start gap-4 pt-2"
                    >
                        <motion.a 
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            href="#projects" 
                            className="px-6 py-4 rounded-2xl bg-purple-600 dark:bg-purple-500 text-white font-bold uppercase tracking-widest text-[11px] flex items-center gap-2 group shadow-xl shadow-purple-500/20 border border-purple-500/30"
                        >
                            Explore Works <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </motion.a>
                        
                        <motion.a 
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            href="/Full Stack Developer Resume.pdf" 
                            download 
                            className="px-6 py-4 rounded-2xl bg-blue-600 dark:bg-blue-500 text-white font-bold uppercase tracking-widest text-[11px] flex items-center gap-2 group shadow-xl border border-blue-500/30"
                        >
                            Resume <ArrowRight size={16} className="rotate-90 group-hover:translate-y-1 transition-transform" />
                        </motion.a>

                        <div className="w-full flex items-center justify-center lg:justify-start gap-3 mt-2">
                            {[
                                { icon: Github, href: "https://github.com/Rika4698", label: "GitHub" },
                                { icon: Linkedin, href: "https://www.linkedin.com/in/sharmin-rika/", label: "LinkedIn" },
                                { icon: Mail, href: "mailto:rekasharmin46@gmail.com", label: "Email" },
                                { icon: HackerRankIcon, href: "https://www.hackerrank.com/profile/sharmin_rika", label: "HackerRank" },
                            ].map((s, i) => (
                                <motion.a 
                                    key={i} 
                                    whileHover={{ scale: 1.15, y: -3 }}
                                    whileTap={{ scale: 0.95 }}
                                    href={s.href} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="p-3.5 rounded-2xl border border-black/5 dark:border-white/10 bg-white/80 dark:bg-white/5 hover:text-purple-600 dark:hover:text-purple-400 hover:border-purple-500/30 transition-colors text-muted-foreground shadow-md backdrop-blur-md"
                                    aria-label={s.label}
                                >
                                    <s.icon size={20} />
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>
                </motion.div>

                {/* ── Blob Image with Framer Floating Physics ── */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    className="order-1 lg:order-2 flex justify-center items-center relative py-6 lg:py-0"
                >
                    <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/10 via-purple-500/15 to-indigo-500/10 blur-[80px] -z-10 rounded-full" />

                    <motion.div
                        animate={{ y: [0, -12, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        className="relative mx-auto"
                        style={{ width: "min(85vw, 450px)", aspectRatio: `${VW}/${VH}` }}
                    >
                        {/* ── Outer SVG Border stroke ── */}
                        <svg
                            viewBox={`0 0 ${VW} ${VH}`}
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="absolute inset-0 w-full h-full pointer-events-none"
                        >
                            <defs>
                                <linearGradient id="bg1" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="#f472b6" />
                                    <stop offset="40%" stopColor="#a855f7" />
                                    <stop offset="75%" stopColor="#6366f1" />
                                    <stop offset="100%" stopColor="#ec4899" />
                                </linearGradient>
                            </defs>
                            <path d={BLOB_BORDER} stroke="url(#bg1)" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>

                        {/* ── Clip path SVG definition ── */}
                        <svg width="0" height="0" className="absolute">
                            <defs>
                                <clipPath id="blobClip" clipPathUnits="objectBoundingBox">
                                    <path d="M 0.500 0.067 C 0.708 0.044, 0.908 0.167, 0.920 0.378 C 0.932 0.578, 0.836 0.770, 0.656 0.867 C 0.572 0.907, 0.488 0.922, 0.416 0.900 C 0.300 0.867, 0.144 0.763, 0.088 0.589 C 0.036 0.430, 0.072 0.215, 0.232 0.119 C 0.308 0.074, 0.400 0.063, 0.500 0.067 Z" />
                                </clipPath>
                            </defs>
                        </svg>

                        {/* ── Image container clipped to blob ── */}
                        <div
                            className="absolute group overflow-hidden"
                            style={{
                                inset: "2%",
                                clipPath: "url(#blobClip)",
                                background: "linear-gradient(135deg,rgba(244,114,182,.18),rgba(99,102,241,.18))",
                            }}
                        >
                            <div
                                className="absolute inset-0 z-10 pointer-events-none"
                                style={{
                                    background: "linear-gradient(145deg,rgba(244,114,182,.25) 0%,transparent 50%)",
                                }}
                            />
                            <Image
                                src="https://i.ibb.co.com/60xWLW5r/profiles.png"
                                alt="Sharmin Akter Reka"
                                fill
                                className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                                sizes="(max-width: 768px) 85vw, 450px"
                                priority
                            />
                        </div>

                        {/* ── Floating HackerRank badge ── */}
                        <motion.a
                            animate={{ y: [0, -8, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                            whileHover={{ scale: 1.1 }}
                            href="https://www.hackerrank.com/profile/sharmin_rika"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="absolute -right-4 sm:-right-6 top-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5 p-2 sm:p-3 bg-white dark:bg-[#090d16] border border-black/10 dark:border-white/10 rounded-2xl shadow-2xl backdrop-blur-md animate-float"
                            title="HackerRank Profile"
                        >
                            <span
                                className="flex items-center justify-center w-7 sm:w-10 h-7 sm:h-10 rounded-xl text-white"
                                style={{ background: "linear-gradient(135deg, #00EA64, #00b050)" }}
                            >
                                <HackerRankIcon size={20} />
                            </span>
                            <span className="text-[9px] font-black uppercase tracking-widest text-green-500">
                                HackerRank
                            </span>
                        </motion.a>

                        {/* Experience Status Badge */}
                                                <motion.div 
                                                    animate={{ y: [0, -6, 0] }}
                                                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                                                    className="absolute bottom-6 sm:bottom-10 -left-2 sm:-left-4 p-3.5 sm:p-5 bg-white dark:bg-[#090d16] border border-black/10 dark:border-white/10 rounded-[1rem] shadow-2xl backdrop-blur-md z-20 animate-float"
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-9 sm:w-11 h-9 sm:h-11 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-600 dark:text-purple-400">
                                                            <Briefcase size={20} />
                                                        </div>
                                                        <div>
                                                            <p className="text-[8px] sm:text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-0.5">Experience</p>
                                                            <p className="text-[9px] sm:text-sm font-black uppercase text-foreground">3+ Months</p>
                                                        </div>
                                                    </div>
                                                </motion.div>

                        {/* ── Floating Laptop badge ── */}
                        {/* <motion.div
                            animate={{ y: [0, 8, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                            className="absolute bottom-6 sm:bottom-10 -left-2 sm:-left-4 p-3 sm:p-4 bg-white/90 dark:bg-[#090d16]/90 border border-black/10 dark:border-white/10 rounded-2xl shadow-2xl backdrop-blur-md animate-float"
                        >
                            <span className="text-2xl sm:text-3xl">💻</span>
                        </motion.div> */}
                    </motion.div>
                </motion.div>

            </div>
        </section>
    );
};
