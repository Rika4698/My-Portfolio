// "use client";

// import { useEffect, useState } from "react";
// import { ArrowRight, Github, Linkedin, Mail, Sparkles, Briefcase } from "lucide-react";
// import Image from "next/image";
// import { motion } from "framer-motion";

// const TYPE_ROLES = [
//     "Full-Stack Developer",
//     "Front-End Developer",
//     "MERN Stack Developer",
//     "Junior Web Developer"
// ];

// const HackerRankIcon = ({ size = 22 }: { size?: number }) => (
//     <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
//         <path d="M12 0c1.285 0 9.75 4.886 10.392 6 .645 1.115.645 11.885 0 13S13.287 24 12 24C10.712 24 2.25 19.114 1.608 18 .963 16.885.963 6.115 1.608 5S10.715 0 12 0zm2.295 6.799c-.141 0-.258.115-.258.258v3.875H9.963V6.908h.701c.141 0 .258-.115.258-.258 0-.094-.05-.172-.124-.218L9.356 5.126a.259.259 0 0 0-.131-.037c-.141 0-.258.115-.258.258v.258H7.505c-.141 0-.258.115-.258.258v12.276c0 .141.115.258.258.258H8.967v.258c0 .141.115.258.258.258.047 0 .09-.013.128-.036l1.441-1.311a.256.256 0 0 0 .127-.222c0-.141-.115-.258-.258-.258h-.7v-3.875h4.074v3.746h-.701c-.141 0-.258.115-.258.258 0 .094.05.172.124.218l1.441 1.311c.038.023.081.036.128.036.141 0 .258-.115.258-.258v-.258h1.463c.141 0 .258-.115.258-.258V5.863c0-.141-.115-.258-.258-.258h-1.463v-.258c0-.141-.115-.258-.258-.258-.047 0-.09.013-.128.036L14.42 6.436a.256.256 0 0 0-.124.105.256.256 0 0 0-.001.258z" />
//     </svg>
// );

// const VW = 500;
// const VH = 540;

// const BLOB_BORDER = "M 250 22 C 360 10, 468 80, 474 200 C 480 310, 430 420, 336 474 C 292 498, 248 506, 210 494 C 150 474, 66 416, 34 318 C 6 230, 24 110, 108 56 C 148 32, 196 26, 250 22 Z";

// export function Hero() {
//     const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
//     const [displayText, setDisplayText] = useState("");
//     const [isDeleting, setIsDeleting] = useState(false);

//     useEffect(() => {
//         const timeout = setTimeout(() => {
//             const currentRole = TYPE_ROLES[currentRoleIndex];
//             if (!isDeleting) {
//                 setDisplayText(currentRole.substring(0, displayText.length + 1));
//                 if (displayText.length === currentRole.length) setTimeout(() => setIsDeleting(true), 1600);
//             } else {
//                 setDisplayText(currentRole.substring(0, displayText.length - 1));
//                 if (displayText.length === 0) {
//                     setIsDeleting(false);
//                     setCurrentRoleIndex((p) => (p + 1) % TYPE_ROLES.length);
//                 }
//             }
//         }, isDeleting ? 40 : 80);
//         return () => clearTimeout(timeout);
//     }, [displayText, isDeleting, currentRoleIndex]);

//     return (
//         <section
//             id="/"
//             className="min-h-screen flex flex-col justify-center px-4 sm:px-6 relative overflow-hidden pt-24 pb-16"
//         >
//             {/* Background glowing blurred circles */}
//             <div className="absolute top-1/4 left-1/4 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-purple-600/10 dark:bg-purple-500/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
//             <div className="absolute bottom-1/4 right-1/4 w-[300px] sm:w-[450px] h-[300px] sm:h-[450px] bg-indigo-600/10 dark:bg-blue-500/10 rounded-full blur-[120px] -z-10 pointer-events-none" />

//             <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center w-full relative z-10">

//                 {/* ── Text Content ── */}
//                 <motion.div 
//                     initial={{ opacity: 0, x: -30 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
//                     className="space-y-8 order-2 lg:order-1 text-center lg:text-left"
//                 >
//                     <motion.div 
//                         initial={{ opacity: 0, y: -15 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ delay: 0.2, duration: 0.6 }}
//                         className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/20 bg-white/60 dark:bg-white/5 backdrop-blur-md shadow-lg shadow-purple-500/5 text-purple-600 dark:text-purple-400 text-[10px] sm:text-[11px] font-black uppercase tracking-[0.2em] mx-auto lg:mx-0"
//                     >
//                         <Sparkles size={14} className="animate-pulse text-purple-500" /> Available for New Projects
//                     </motion.div>

//                     <div className="space-y-4">
//                         <div className="overflow-hidden">
//                             <h1 className="text-4xl sm:text-6xl md:text-7xl xl:text-8xl font-black tracking-tighter leading-[0.9] uppercase">
//                                 <motion.span 
//                                     initial={{ y: 50, opacity: 0 }}
//                                     animate={{ y: 0, opacity: 1 }}
//                                     transition={{ delay: 0.3, duration: 0.7, ease: "easeOut" }}
//                                     className="block"
//                                 >
//                                     SHARMIN
//                                 </motion.span>
//                                 <motion.span 
//                                     initial={{ y: 50, opacity: 0 }}
//                                     animate={{ y: 0, opacity: 1 }}
//                                     transition={{ delay: 0.45, duration: 0.7, ease: "easeOut" }}
//                                     className="block bg-clip-text text-transparent bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 dark:from-purple-400 dark:to-blue-400"
//                                 >
//                                     AKTER REKA
//                                 </motion.span>
//                             </h1>
//                         </div>

//                         <div className="h-10 sm:h-12 flex items-center justify-center lg:justify-start">
//                             <p className="text-base sm:text-xl md:text-2xl lg:text-3xl text-purple-600 dark:text-purple-400 font-extrabold uppercase tracking-widest font-mono">
//                                 {displayText}<span className="animate-blink border-r-4 border-current ml-1" />
//                             </p>
//                         </div>

//                         <motion.p 
//                             initial={{ opacity: 0, y: 20 }}
//                             animate={{ opacity: 1, y: 0 }}
//                             transition={{ delay: 0.6, duration: 0.7 }}
//                             className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed font-semibold"
//                         >
//                             From concept to code — I design and build digital products people love to use.
//                         </motion.p>
//                     </div>

//                     <motion.div 
//                         initial={{ opacity: 0, y: 20 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ delay: 0.75, duration: 0.7 }}
//                         className="flex flex-wrap justify-center lg:justify-start gap-4 pt-2"
//                     >
//                         <motion.a 
//                             whileHover={{ scale: 1.05, y: -2 }}
//                             whileTap={{ scale: 0.95 }}
//                             href="#projects" 
//                             className="px-6 py-4 rounded-2xl bg-purple-600 dark:bg-purple-500 text-white font-bold uppercase tracking-widest text-[11px] flex items-center gap-2 group shadow-xl shadow-purple-500/20 border border-purple-500/30"
//                         >
//                             Explore Works <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
//                         </motion.a>
                        
//                         <motion.a 
//                             whileHover={{ scale: 1.05, y: -2 }}
//                             whileTap={{ scale: 0.95 }}
//                             href="/Full Stack Developer Resume.pdf" 
//                             download 
//                             className="px-6 py-4 rounded-2xl bg-blue-600 dark:bg-blue-500 text-white font-bold uppercase tracking-widest text-[11px] flex items-center gap-2 group shadow-xl border border-blue-500/30"
//                         >
//                             Resume <ArrowRight size={16} className="rotate-90 group-hover:translate-y-1 transition-transform" />
//                         </motion.a>

//                         <div className="w-full flex items-center justify-center lg:justify-start gap-3 mt-2">
//                             {[
//                                 { icon: Github, href: "https://github.com/Rika4698", label: "GitHub" },
//                                 { icon: Linkedin, href: "https://www.linkedin.com/in/sharmin-rika/", label: "LinkedIn" },
//                                 { icon: Mail, href: "mailto:rekasharmin46@gmail.com", label: "Email" },
//                                 { icon: HackerRankIcon, href: "https://www.hackerrank.com/profile/sharmin_rika", label: "HackerRank" },
//                             ].map((s, i) => (
//                                 <motion.a 
//                                     key={i} 
//                                     whileHover={{ scale: 1.15, y: -3 }}
//                                     whileTap={{ scale: 0.95 }}
//                                     href={s.href} 
//                                     target="_blank" 
//                                     rel="noopener noreferrer"
//                                     className="p-3.5 rounded-2xl border border-black/5 dark:border-white/10 bg-white/80 dark:bg-white/5 hover:text-purple-600 dark:hover:text-purple-400 hover:border-purple-500/30 transition-colors text-muted-foreground shadow-md backdrop-blur-md"
//                                     aria-label={s.label}
//                                 >
//                                     <s.icon size={20} />
//                                 </motion.a>
//                             ))}
//                         </div>
//                     </motion.div>
//                 </motion.div>

//                 {/* ── Blob Image with Framer Floating Physics ── */}
//                 <motion.div 
//                     initial={{ opacity: 0, scale: 0.9 }}
//                     animate={{ opacity: 1, scale: 1 }}
//                     transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
//                     className="order-1 lg:order-2 flex justify-center items-center relative py-6 lg:py-0"
//                 >
//                     <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/10 via-purple-500/15 to-indigo-500/10 blur-[80px] -z-10 rounded-full" />

//                     <motion.div
//                         animate={{ y: [0, -12, 0] }}
//                         transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
//                         className="relative mx-auto"
//                         style={{ width: "min(85vw, 450px)", aspectRatio: `${VW}/${VH}` }}
//                     >
//                         {/* ── Outer SVG Border stroke ── */}
//                         <svg
//                             viewBox={`0 0 ${VW} ${VH}`}
//                             fill="none"
//                             xmlns="http://www.w3.org/2000/svg"
//                             className="absolute inset-0 w-full h-full pointer-events-none"
//                         >
//                             <defs>
//                                 <linearGradient id="bg1" x1="0%" y1="0%" x2="100%" y2="100%">
//                                     <stop offset="0%" stopColor="#f472b6" />
//                                     <stop offset="40%" stopColor="#a855f7" />
//                                     <stop offset="75%" stopColor="#6366f1" />
//                                     <stop offset="100%" stopColor="#ec4899" />
//                                 </linearGradient>
//                             </defs>
//                             <path d={BLOB_BORDER} stroke="url(#bg1)" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
//                         </svg>

//                         {/* ── Clip path SVG definition ── */}
//                         <svg width="0" height="0" className="absolute">
//                             <defs>
//                                 <clipPath id="blobClip" clipPathUnits="objectBoundingBox">
//                                     <path d="M 0.500 0.067 C 0.708 0.044, 0.908 0.167, 0.920 0.378 C 0.932 0.578, 0.836 0.770, 0.656 0.867 C 0.572 0.907, 0.488 0.922, 0.416 0.900 C 0.300 0.867, 0.144 0.763, 0.088 0.589 C 0.036 0.430, 0.072 0.215, 0.232 0.119 C 0.308 0.074, 0.400 0.063, 0.500 0.067 Z" />
//                                 </clipPath>
//                             </defs>
//                         </svg>

//                         {/* ── Image container clipped to blob ── */}
//                         <div
//                             className="absolute group overflow-hidden"
//                             style={{
//                                 inset: "2%",
//                                 clipPath: "url(#blobClip)",
//                                 background: "linear-gradient(135deg,rgba(244,114,182,.18),rgba(99,102,241,.18))",
//                             }}
//                         >
//                             <div
//                                 className="absolute inset-0 z-10 pointer-events-none"
//                                 style={{
//                                     background: "linear-gradient(145deg,rgba(244,114,182,.25) 0%,transparent 50%)",
//                                 }}
//                             />
//                             <Image
//                                 src="/profiles.png"
//                                 alt="Sharmin Akter Reka"
//                                 fill
//                                 className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
//                                 sizes="(max-width: 768px) 85vw, 450px"
//                                 priority
//                             />
//                         </div>

//                         {/* ── Floating HackerRank badge ── */}
//                         <motion.a
//                             animate={{ y: [0, -8, 0] }}
//                             transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
//                             whileHover={{ scale: 1.1 }}
//                             href="https://www.hackerrank.com/profile/sharmin_rika"
//                             target="_blank"
//                             rel="noopener noreferrer"
//                             className="absolute -right-4 sm:-right-6 top-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5 p-2 sm:p-3 bg-white dark:bg-[#090d16] border border-black/10 dark:border-white/10 rounded-2xl shadow-2xl backdrop-blur-md animate-float"
//                             title="HackerRank Profile"
//                         >
//                             <span
//                                 className="flex items-center justify-center w-7 sm:w-10 h-7 sm:h-10 rounded-xl text-white"
//                                 style={{ background: "linear-gradient(135deg, #00EA64, #00b050)" }}
//                             >
//                                 <HackerRankIcon size={20} />
//                             </span>
//                             <span className="text-[9px] font-black uppercase tracking-widest text-green-500">
//                                 HackerRank
//                             </span>
//                         </motion.a>

//                         {/* Experience Status Badge */}
//                                                 <motion.div 
//                                                     animate={{ y: [0, -6, 0] }}
//                                                     transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
//                                                     className="absolute bottom-6 sm:bottom-10 -left-2 sm:-left-4 p-3.5 sm:p-5 bg-white dark:bg-[#090d16] border border-black/10 dark:border-white/10 rounded-[1rem] shadow-2xl backdrop-blur-md z-20 animate-float"
//                                                 >
//                                                     <div className="flex items-center gap-3">
//                                                         <div className="w-9 sm:w-11 h-9 sm:h-11 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-600 dark:text-purple-400">
//                                                             <Briefcase size={20} />
//                                                         </div>
//                                                         <div>
//                                                             <p className="text-[8px] sm:text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-0.5">Experience</p>
//                                                             <p className="text-[9px] sm:text-sm font-black uppercase text-foreground">3+ Months</p>
//                                                         </div>
//                                                     </div>
//                                                 </motion.div>

//                         {/* ── Floating Laptop badge ── */}
//                         {/* <motion.div
//                             animate={{ y: [0, 8, 0] }}
//                             transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
//                             className="absolute bottom-6 sm:bottom-10 -left-2 sm:-left-4 p-3 sm:p-4 bg-white/90 dark:bg-[#090d16]/90 border border-black/10 dark:border-white/10 rounded-2xl shadow-2xl backdrop-blur-md animate-float"
//                         >
//                             <span className="text-2xl sm:text-3xl">💻</span>
//                         </motion.div> */}
//                     </motion.div>
//                 </motion.div>

//             </div>
//         </section>
//     );
// };




"use client";

import React, { useEffect, useState } from "react";
import {
    ArrowRight,
    Github,
    Linkedin,
    Mail,
    Sparkles,
    Briefcase,
    Download,
    CheckCircle2,
} from "lucide-react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const TYPE_ROLES = [
    "Full-Stack Developer",
    "Front-End Developer",
    "MERN Stack Developer",
    "Junior Web Developer",
];


const LEETCODE_URL = "https://leetcode.com/u/Rika_46/";

const HackerRankIcon = ({ size = 20 }: { size?: number }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path d="M12 0c1.285 0 9.75 4.886 10.392 6 .645 1.115.645 11.885 0 13S13.287 24 12 24C10.712 24 2.25 19.114 1.608 18 .963 16.885.963 6.115 1.608 5S10.715 0 12 0zm2.295 6.799c-.141 0-.258.115-.258.258v3.875H9.963V6.908h.701c.141 0 .258-.115.258-.258 0-.094-.05-.172-.124-.218L9.356 5.126a.259.259 0 0 0-.131-.037c-.141 0-.258.115-.258.258v.258H7.505c-.141 0-.258.115-.258.258v12.276c0 .141.115.258.258.258H8.967v.258c0 .141.115.258.258.258.047 0 .09-.013.128-.036l1.441-1.311a.256.256 0 0 0 .127-.222c0-.141-.115-.258-.258-.258h-.7v-3.875h4.074v3.746h-.701c-.141 0-.258.115-.258.258 0 .094.05.172.124.218l1.441 1.311c.038.023.081.036.128.036.141 0 .258-.115.258-.258v-.258h1.463c.141 0 .258-.115.258-.258V5.863c0-.141-.115-.258-.258-.258h-1.463v-.258c0-.141-.115-.258-.258-.258-.047 0-.09.013-.128.036L14.42 6.436a.256.256 0 0 0-.124.105.256.256 0 0 0-.001.258z" />
    </svg>
);

const LeetCodeIcon = ({ size = 20 }: { size?: number }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
    </svg>
);

const VW = 500;
const VH = 540;

const BLOB_BORDER =
    "M 250 22 C 360 10, 468 80, 474 200 C 480 310, 430 420, 336 474 C 292 498, 248 506, 210 494 C 150 474, 66 416, 34 318 C 6 230, 24 110, 108 56 C 148 32, 196 26, 250 22 Z";

export function Hero() {
    const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
    const [displayText, setDisplayText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    const shouldReduceMotion = useReducedMotion();

    useEffect(() => {
        const currentRole = TYPE_ROLES[currentRoleIndex];
        const isFullyTyped = !isDeleting && displayText.length === currentRole.length;
        const isFullyDeleted = isDeleting && displayText.length === 0;

        // Pause on a finished word, then start deleting (single timer, always cleaned up).
        if (isFullyTyped) {
            const pause = setTimeout(() => setIsDeleting(true), 1600);
            return () => clearTimeout(pause);
        }

        // Word fully erased: move on to the next role.
        if (isFullyDeleted) {
            const next = setTimeout(() => {
                setIsDeleting(false);
                setCurrentRoleIndex((p) => (p + 1) % TYPE_ROLES.length);
            }, 250);
            return () => clearTimeout(next);
        }

        const timeout = setTimeout(
            () => {
                setDisplayText(
                    isDeleting
                        ? currentRole.substring(0, displayText.length - 1)
                        : currentRole.substring(0, displayText.length + 1)
                );
            },
            isDeleting ? 40 : 80
        );
        return () => clearTimeout(timeout);
    }, [displayText, isDeleting, currentRoleIndex]);

    const socialLinks = [
        {
            icon: Github,
            href: "https://github.com/Rika4698",
            label: "GitHub",
            hoverClass: "hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-white/30",
        },
        {
            icon: Linkedin,
            href: "https://www.linkedin.com/in/sharmin-rika/",
            label: "LinkedIn",
            hoverClass: "hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-500/40",
        },
        {
            icon: Mail,
            href: "mailto:rekasharmin46@gmail.com",
            label: "Email",
            hoverClass: "hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-500/40",
        },
        {
            icon: HackerRankIcon,
            href: "https://www.hackerrank.com/profile/sharmin_rika",
            label: "HackerRank",
            hoverClass: "hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-500/40",
        },
        {
            icon: LeetCodeIcon,
            href: LEETCODE_URL,
            label: "LeetCode (100+ Solved)",
            hoverClass: "hover:text-amber-500 dark:hover:text-amber-400 hover:border-amber-500/40",
        },
    ];

    return (
        <section
            id="/"
            className="min-h-screen flex flex-col justify-center px-4 sm:px-6 lg:px-10 relative overflow-hidden pt-24 sm:pt-28 pb-16"
        >
            {/* Global SVG ClipPath Definition (kept outside 3D transformed elements) */}
            <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
                <defs>
                    <clipPath id="blobClip" clipPathUnits="objectBoundingBox">
                        <path d="M 0.500 0.067 C 0.708 0.044, 0.908 0.167, 0.920 0.378 C 0.932 0.578, 0.836 0.770, 0.656 0.867 C 0.572 0.907, 0.488 0.922, 0.416 0.900 C 0.300 0.867, 0.144 0.763, 0.088 0.589 C 0.036 0.430, 0.072 0.215, 0.232 0.119 C 0.308 0.074, 0.400 0.063, 0.500 0.067 Z" />
                    </clipPath>
                </defs>
            </svg>

            {/* 3D Perspective Grid Backdrop & Layered Ambient Lighting */}
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(to_right,rgba(37,99,235,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(37,99,235,0.04)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_45%,#000_35%,transparent_100%)] pointer-events-none -z-10"
            />
            <div className="absolute top-1/4 left-1/4 w-[320px] sm:w-[520px] h-[320px] sm:h-[520px] bg-blue-600/12 dark:bg-blue-500/12 rounded-full blur-[130px] -z-10 pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-[280px] sm:w-[460px] h-[280px] sm:h-[460px] bg-sky-500/10 dark:bg-cyan-500/10 rounded-full blur-[130px] -z-10 pointer-events-none" />

            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 xl:gap-16 items-center w-full relative z-10">
                {/* ── Left Column: Open Editorial 3D Typography & Actions (Always Visible First, Zero Card Wrapper) ── */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-6 sm:space-y-7 order-2 lg:order-2 text-center lg:text-left relative z-20"
                >
                    {/* Live Availability Pill */}
                    <motion.div
                        initial={{ opacity: 0, y: -15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15, duration: 0.6 }}
                        className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-blue-500/25 bg-white/80 dark:bg-white/5 backdrop-blur-md shadow-[0_8px_24px_-6px_rgba(37,99,235,0.2)] text-blue-700 dark:text-sky-300 text-[10px] sm:text-[11px] font-black uppercase tracking-[0.22em] mx-auto lg:mx-0"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                        </span>
                        <Sparkles size={13} className="text-blue-500" />
                        Available for Full-Stack Roles
                    </motion.div>

                    {/* 3D Layered Display Name */}
                    <div className="space-y-3 sm:space-y-4">
                        <div className="py-1">
                            <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-[4.75rem] font-black tracking-tighter leading-[0.94] uppercase">
                                <motion.span
                                    initial={{ y: 40, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.25, duration: 0.7, ease: "easeOut" }}
                                    className="block text-slate-900 dark:text-white"
                                >
                                    SHARMIN
                                </motion.span>
                                <motion.span
                                    initial={{ y: 40, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.4, duration: 0.7, ease: "easeOut" }}
                                    className="block bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-500 dark:from-blue-400 dark:via-sky-400 dark:to-cyan-300"
                                >
                                    AKTER REKA
                                </motion.span>
                            </h1>
                        </div>

                        {/* Typewriter Role Line */}
                        <div className="h-9 sm:h-11 flex items-center justify-center lg:justify-start">
                            <p className="text-base sm:text-xl md:text-2xl text-blue-600 dark:text-sky-400 font-extrabold uppercase tracking-widest font-mono">
                                {displayText}
                                <span className="animate-blink border-r-4 border-current ml-1" />
                            </p>
                        </div>

                        {/* Concise Pitch */}
                        <motion.p
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.55, duration: 0.7 }}
                            className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-semibold"
                        >
                            Transforming ideas into innovative digital solutions through clean code, scalable architecture, and intuitive user experiences.
                        </motion.p>

                        {/* Open Recruiter Proof Strip (Inline Typography, Zero Cards) */}
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.65, duration: 0.6 }}
                            className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 pt-1 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200"
                        >
                              
                            <span className="inline-flex items-center gap-1.5">
                                <CheckCircle2 size={15} className="text-emerald-500" />
                                <span>B.Sc. in CSE</span>
                            </span>
                              <span className="hidden sm:inline text-slate-400 dark:text-slate-600">•</span>
                           
                            <a
                                href={LEETCODE_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 hover:text-amber-500 transition-colors"
                            >
                                <span className="text-amber-500">
                                    <LeetCodeIcon size={16} />
                                </span>
                                <span>100+ LeetCode Solved</span>
                            </a>
                            {/* <span className="hidden sm:inline text-slate-400 dark:text-slate-600">•</span>
                            <span className="inline-flex items-center gap-1.5">
                                <CheckCircle2 size={15} className="text-blue-500" />
                                <span>3+ Months Industry Exp.</span>
                            </span> */}
                          
                        </motion.div>
                    </div>

                    {/* 3D Tactile CTAs & Social Pills */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.75, duration: 0.7 }}
                        className="flex flex-col items-center lg:items-start gap-5 pt-2"
                    >
                        <div className="flex flex-wrap justify-center lg:justify-start gap-3.5 sm:gap-4">
                            <motion.a
                                whileHover={{ scale: 1.04, y: -3 }}
                                whileTap={{ scale: 0.96 }}
                                href="#projects"
                                className="px-7 py-4 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-black uppercase tracking-widest text-[11px] sm:text-xs flex items-center gap-2.5 group shadow-[0_14px_30px_-8px_rgba(37,99,235,0.55),inset_0_1px_1px_rgba(255,255,255,0.3)] transition-shadow"
                            >
                                Explore Works
                                <ArrowRight
                                    size={16}
                                    className="group-hover:translate-x-1 transition-transform"
                                />
                            </motion.a>

                            <motion.a
                                whileHover={{ scale: 1.04, y: -3 }}
                                whileTap={{ scale: 0.96 }}
                                href="/Full Stack Developer Resume.pdf"
                                download
                                className="px-7 py-4 rounded-full bg-white/90 dark:bg-white/5 border border-black/10 dark:border-white/15 text-slate-900 dark:text-white hover:border-blue-500/50 hover:text-blue-600 dark:hover:text-sky-400 font-black uppercase tracking-widest text-[11px] sm:text-xs flex items-center gap-2.5 group shadow-[0_12px_28px_-10px_rgba(15,23,42,0.18)] backdrop-blur-md transition-colors"
                            >
                                <Download
                                    size={15}
                                    className="group-hover:translate-y-0.5 transition-transform text-blue-600 dark:text-sky-400"
                                />
                                Download Resume
                            </motion.a>
                        </div>

                        {/* Social & Competitive Coding Icon Strip (Includes LeetCode) */}
                        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3 pt-1">
                            {socialLinks.map((s, i) => (
                                <motion.a
                                    key={i}
                                    whileHover={{ scale: 1.12, y: -3 }}
                                    whileTap={{ scale: 0.95 }}
                                    href={s.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`p-3.5 rounded-full border border-black/10 dark:border-white/10 bg-white/85 dark:bg-white/5 transition-all text-slate-600 dark:text-slate-300 shadow-[0_8px_20px_-6px_rgba(15,23,42,0.15)] backdrop-blur-md ${s.hoverClass}`}
                                    aria-label={s.label}
                                    title={s.label}
                                >
                                    <s.icon size={19} />
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>
                </motion.div>


                {/* ── Right Column: 3D Interactive Floating Portrait Stage (Bounded & Non-Overlapping) ── */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    className="order-1 lg:order-2 flex justify-center items-center relative py-4 sm:py-6 lg:py-0 px-4 sm:px-8" 
                >
                    <motion.div
                        style={{ aspectRatio: `${VW}/${VH}` }}
                        animate={shouldReduceMotion ? undefined : { y: [0, -8, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        className="relative w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[400px] xl:max-w-[430px] mx-auto will-change-transform"
                    >
                        {/* Back Layer: Aurora Halo & 3D Orbit Rings (decorative, not a card) */}
                        <div
                            aria-hidden="true"
                            className="absolute -inset-4 rounded-full bg-gradient-to-tr from-sky-500/20 via-blue-500/25 to-cyan-400/20 blur-[65px] pointer-events-none z-0"
                        />
                        <div
                            aria-hidden="true"
                            className="absolute -inset-6 sm:-inset-8 pointer-events-none z-0 [perspective:900px]"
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

                        {/* Mid Layer: Organic Blob Portrait */}
                        <div className="relative w-full h-full z-10">
                            <svg
                                viewBox={`0 0 ${VW} ${VH}`}
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                className="absolute inset-0 w-full h-full pointer-events-none drop-shadow-[0_18px_35px_rgba(37,99,235,0.3)]"
                            >
                                <defs>
                                    <linearGradient id="bg1" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" stopColor="#38bdf8" />
                                        <stop offset="40%" stopColor="#2563eb" />
                                        <stop offset="75%" stopColor="#0ea5e9" />
                                        <stop offset="100%" stopColor="#06b6d4" />
                                    </linearGradient>
                                </defs>
                                <path
                                    d={BLOB_BORDER}
                                    stroke="url(#bg1)"
                                    strokeWidth="5"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>

                            <div
                                className="absolute group overflow-hidden"
                                style={{
                                    inset: "2%",
                                    clipPath: "url(#blobClip)",
                                    background:
                                        "linear-gradient(135deg,rgba(56,189,248,.18),rgba(37,99,235,.18))",
                                }}
                            >
                                <div
                                    className="absolute inset-0 z-10 pointer-events-none"
                                    style={{
                                        background:
                                            "linear-gradient(145deg,rgba(56,189,248,.22) 0%,transparent 50%)",
                                    }}
                                />
                                <Image
                                    src="/profiles.png"
                                    alt="Sharmin Akter Reka"
                                    fill
                                    className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                                    sizes="(max-width: 640px) 300px, (max-width: 1024px) 380px, 430px"
                                    priority
                                />
                            </div>
                        </div>

                        {/* Floating Pill 1: LeetCode 100+ Problem Solve (Top-Right Perimeter, Clear of Face & Left Text) */}
                        <motion.a
                            animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
                            transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
                            whileHover={{ scale: 1.07 }}
                            href={LEETCODE_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="LeetCode — 100+ Problems Solved"
                            className="absolute top-1 -right-6 sm:top-5 sm:-right-12 z-20 flex items-center gap-2 pl-1.5 pr-3 sm:pl-2 sm:pr-4 py-1.5 sm:py-2 rounded-full bg-white/95 dark:bg-[#090d16]/95 border border-amber-500/35 shadow-[0_16px_36px_-10px_rgba(245,158,11,0.38)] backdrop-blur-xl"
                        >
                            <span
                                className="flex items-center justify-center w-7 h-7 sm:w-9 sm:h-9 rounded-full text-white shadow-md shadow-amber-500/30 flex-shrink-0"
                                style={{
                                    background: "linear-gradient(135deg, #FFA116, #F59E0B)",
                                }}
                            >
                                <LeetCodeIcon size={16} />
                            </span>
                            <div className="leading-tight">
                                <p className="text-[8px] sm:text-[9px] font-black uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                                    LeetCode
                                </p>
                                <p className="text-[10px] sm:text-xs font-black text-slate-900 dark:text-white whitespace-nowrap">
                                    100+ Problem Solve
                                </p>
                            </div>
                        </motion.a>

                        {/* Floating Pill 2: HackerRank (Lower-Right Perimeter) */}
                        <motion.a
                            animate={shouldReduceMotion ? undefined : { y: [0, -7, 0] }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: 0.6,
                            }}
                            whileHover={{ scale: 1.07 }}
                            href="https://www.hackerrank.com/profile/sharmin_rika"
                            target="_blank"
                            rel="noopener noreferrer"
                            title="HackerRank Profile"
                            className="absolute bottom-14 -right-3 sm:bottom-20 sm:-right-6 z-20 flex items-center gap-2 pl-1.5 pr-3 sm:pl-2 sm:pr-3.5 py-1.5 sm:py-2 rounded-full bg-white/95 dark:bg-[#090d16]/95 border border-emerald-500/35 shadow-[0_16px_36px_-10px_rgba(16,185,129,0.38)] backdrop-blur-xl"
                        >
                            <span
                                className="flex items-center justify-center w-7 h-7 sm:w-9 sm:h-9 rounded-full text-white shadow-md shadow-emerald-500/30 flex-shrink-0"
                                style={{
                                    background: "linear-gradient(135deg, #00EA64, #00b050)",
                                }}
                            >
                                <HackerRankIcon size={16} />
                            </span>
                            <span className="text-[10px] sm:text-xs font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400 whitespace-nowrap">
                                HackerRank
                            </span>
                        </motion.a>

                        {/* Floating Pill 3: Experience 3+ Months (Bottom-Left Perimeter) */}
                        <motion.div
                            animate={shouldReduceMotion ? undefined : { y: [0, 6, 0] }}
                            transition={{
                                duration: 4.6,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: 0.3,
                            }}
                            className="absolute bottom-9 -left-3 sm:bottom-16 sm:-left-2 z-20 flex items-center gap-2 pl-1.5 pr-3 sm:pl-2 sm:pr-4 py-1.5 sm:py-2 rounded-full bg-white/95 dark:bg-[#090d16]/95 border border-blue-500/35 shadow-[0_16px_36px_-10px_rgba(37,99,235,0.38)] backdrop-blur-xl"
                        >
                            <span className="flex items-center justify-center w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-500/30 flex-shrink-0">
                                <Briefcase size={15} />
                            </span>
                            <div className="leading-tight">
                                <p className="text-[8px] sm:text-[9px] font-black uppercase tracking-[0.18em] text-blue-600 dark:text-sky-400">
                                    Experience
                                </p>
                                <p className="text-[10px] sm:text-xs font-black text-slate-900 dark:text-white whitespace-nowrap">
                                    3+ Months
                                </p>
                            </div>
                        </motion.div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
