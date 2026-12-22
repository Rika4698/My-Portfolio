// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import { Calendar, MapPin, Sparkles, Briefcase, Code2 } from "lucide-react";
// import { motion } from "framer-motion";

// interface ExperienceItem {
//     role: string;
//     company: string;
//     employmentType: string;
//     period: string;
//     duration: string;
//     locationType: string;
//     skills: string[];
// }

// const experienceData: ExperienceItem[] = [
//     {
//         role: "Junior Web Developer",
//         company: "SM Technology",
//         employmentType: "Full-time",
//         period: "May 2026 – 15 August 2026",
//         duration: "3+ mon",
//         locationType: "On-site",
//         skills: ["Web Development", "JavaScript", "GSAP", "HTML5", "CSS3 / Tailwind CSS", "Front Design"],
//     }
// ];

// export function Experience() {
//     return (
//         <section id="experience" className="py-24 sm:py-32 px-4 sm:px-6 relative overflow-hidden bg-background">
//             {/* Ambient Lighting */}
//             <div className="absolute top-1/3 right-10 w-96 h-96 bg-purple-600/10 dark:bg-purple-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />

//             <div className="max-w-7xl mx-auto z-10 relative">
//                 <motion.div 
//                     initial={{ opacity: 0, y: -20 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     viewport={{ once: true, amount: 0.3 }}
//                     transition={{ duration: 0.7, ease: "easeOut" }}
//                     className="text-center mb-16 sm:mb-24 space-y-4"
//                 >
//                     <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-purple-500/20 bg-white/60 dark:bg-white/5 backdrop-blur-md shadow-lg shadow-purple-500/5 text-purple-600 dark:text-purple-400 text-[10px] font-black uppercase tracking-[0.3em]">
//                         <Briefcase size={14} /> Career Journey
//                     </div>
//                     <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter uppercase bg-clip-text text-transparent bg-gradient-to-b from-black to-black/20  dark:from-white dark:to-white/20">
//                         Work <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-purple-400 dark:to-blue-400">Experience.</span>
//                     </h2>
//                     <p className="text-muted-foreground font-semibold text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
//                         My professional journey building modern, high-performance web applications.
//                     </p>
//                 </motion.div>

//                 <div className="max-w-4xl mx-auto space-y-8">
//                     {experienceData.map((exp, idx) => (
//                         <motion.div
//                             key={idx}
//                             initial={{ opacity: 0, y: 40 }}
//                             whileInView={{ opacity: 1, y: 0 }}
//                             viewport={{ once: true, amount: 0.2 }}
//                             transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
//                             className="p-8 sm:p-10 rounded-[2rem] sm:rounded-[2.5rem] bg-white/80 dark:bg-[#0a0f1d]/80 backdrop-blur-xl border border-black/5 dark:border-white/10 shadow-xl shadow-purple-500/5 space-y-6"
//                         >
//                             <div className="flex flex-col sm:flex-row sm:items-start gap-5">
//                                 {/* Briefcase Icon Badge */}
//                                 <div className="w-14 h-14 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-600 dark:text-purple-400 shrink-0 shadow-sm">
//                                     <Briefcase size={26} />
//                                 </div>

//                                 <div className="flex-grow space-y-4">
//                                     <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//                                         <div className="space-y-1">
//                                             <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-foreground">
//                                                 {exp.role}
//                                             </h3>
//                                             <p className="text-base sm:text-lg font-extrabold text-purple-600 dark:text-purple-400 flex items-center gap-2">
//                                                 <span>{exp.company}</span>
//                                                 <span className="text-muted-foreground">•</span>
//                                                 <span className="text-muted-foreground text-sm mt-1 font-semibold">{exp.employmentType}</span>
//                                             </p>
//                                         </div>

//                                         <div className="flex whitespace-nowrap items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 text-[10px] md:text-xs font-black uppercase tracking-wider w-fit">
//                                             <Calendar size={14} />
//                                             <span>{exp.period}</span>
//                                             <span>({exp.duration})</span>
//                                         </div>
//                                     </div>

//                                     <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-muted-foreground">
//                                         <MapPin size={16} className="text-green-500" />
//                                         <span>{exp.locationType}</span>
//                                     </div>
//                                 </div>
//                             </div>

//                             <div className="pt-4 space-y-3 border-t border-black/5 dark:border-white/10">
//                                 <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-foreground/80">
//                                     <Code2 size={14} className="text-purple-500" />
//                                     <span>Skills & Technologies</span>
//                                 </div>

//                                 <div className="flex flex-wrap gap-2">
//                                     {exp.skills.map((skill, sIdx) => (
//                                         <span
//                                             key={sIdx}
//                                             className="px-3 py-1.5 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20 text-xs font-bold uppercase tracking-wider"
//                                         >
//                                             {skill}
//                                         </span>
//                                     ))}
//                                 </div>
//                             </div>
//                         </motion.div>
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// }


"use client";

import {
    Calendar,
    MapPin,
    Briefcase,
    Code2,
    CheckCircle2,
    Sparkles,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

interface ExperienceItem {
    role: string;
    company: string;
    employmentType: string;
    period: string;
    duration: string;
    locationType: string;
    highlights: string[];
    skills: string[];
}

const experienceData: ExperienceItem[] = [
    {
        role: "Junior Web Developer",
        company: "SM Technology",
        employmentType: "Full-time",
        period: "May 2026 – 15 August 2026",
        duration: "3+ mon",
        locationType: "On-site",
        highlights: [
            "Developed responsive web applications using JavaScript.",
            "Built reusable UI components and interactive animations using CSS and GSAP.",
            "Collaborated with the development team to implement frontend features and resolve UI-related bugs.",
        ],
        skills: [
            "Web Development",
            "JavaScript",
            "GSAP",
            "HTML5",
            "CSS3 / Tailwind CSS",
            "Front Design",
        ],
    },
];

export function Experience() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section
            id="experience"
            className="py-24 sm:py-32 px-4 sm:px-6 relative overflow-hidden bg-slate-50/40 dark:bg-[#020617]"
        >
            {/* 3D Perspective Grid & Ambient Lighting */}
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(to_right,rgba(37,99,235,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(37,99,235,0.035)_1px,transparent_1px)] bg-[size:52px_52px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_35%,transparent_100%)] pointer-events-none -z-10"
            />
            <div className="absolute top-1/3 right-10 w-96 h-96 bg-blue-600/10 dark:bg-blue-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />
            <div className="absolute bottom-1/4 left-10 w-80 h-80 bg-sky-500/10 dark:bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />

            <div className="max-w-6xl mx-auto z-10 relative">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="text-center mb-16 sm:mb-24 space-y-4"
                >
                    <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-blue-500/25 bg-white/80 dark:bg-white/5 backdrop-blur-md shadow-lg shadow-blue-500/5 text-blue-600 dark:text-sky-400 text-[10px] font-black uppercase tracking-[0.3em]">
                        <Sparkles size={14} /> Career Journey
                    </div>
                    <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter uppercase bg-clip-text text-transparent bg-gradient-to-b from-slate-900 to-slate-900/35 dark:from-white dark:to-white/25">
                        Work{" "}
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-300">
                            Experience.
                        </span>
                    </h2>
                    <p className="text-slate-600 dark:text-slate-300 font-semibold text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                        Hands-on industry experience shipping responsive, animation-rich production interfaces.
                    </p>
                </motion.div>

                {/* Open 3D Vertical Timeline (Zero Card Boxes) */}
                <div className="max-w-5xl mx-auto space-y-16">
                    {experienceData.map((exp, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 36 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                            className="relative pl-8 sm:pl-16 pb-4"
                        >
                            {/* Glowing 3D Vertical Rail */}
                            <div
                                aria-hidden="true"
                                className="absolute left-5 sm:left-7 top-14 bottom-0 w-[2px] bg-gradient-to-b from-blue-600 via-sky-500/60 to-transparent"
                            />

                            {/* 3D Floating Timeline Orb */}
                            <motion.div
                                whileHover={
                                    shouldReduceMotion
                                        ? undefined
                                        : { scale: 1.1 }
                                }
                                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                                className="absolute left-0 top-0 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 p-[2px] shadow-[0_14px_30px_-6px_rgba(37,99,235,0.55)] [perspective:600px]"
                            >
                                <div className="w-full h-full rounded-full bg-white dark:bg-[#090d16] flex items-center justify-center text-blue-600 dark:text-sky-400">
                                    <Briefcase size={22} />
                                </div>
                            </motion.div>

                            {/* Open Content Stream */}
                            <div className="space-y-7 pt-1">
                                {/* Top Role, Company & Floating Metadata Pills */}
                                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                                    <div className="space-y-1.5">
                                        <span className="text-[10px] font-black uppercase tracking-[0.28em] text-blue-600 dark:text-sky-400">
                                            0{idx + 1} • Industry Role
                                        </span>
                                        <h3 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white">
                                            {exp.role}
                                        </h3>
                                        <p className="text-base sm:text-xl font-extrabold text-blue-600 dark:text-sky-400 flex flex-wrap items-center gap-2">
                                            <span>{exp.company}</span>
                                            <span className="text-slate-400 dark:text-slate-600">•</span>
                                            <span className="text-slate-600 dark:text-slate-300 text-sm sm:text-base font-bold">
                                                {exp.employmentType}
                                            </span>
                                        </p>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-2.5">
                                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/85 dark:bg-white/5 border border-blue-500/25 text-blue-700 dark:text-sky-300 text-[11px] sm:text-xs font-black uppercase tracking-wider shadow-sm backdrop-blur-md">
                                            <Calendar size={14} className="text-blue-500" />
                                            {exp.period} ({exp.duration})
                                        </span>

                                        <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/85 dark:bg-white/5 border border-emerald-500/25 text-emerald-700 dark:text-emerald-400 text-[11px] sm:text-xs font-black uppercase tracking-wider shadow-sm backdrop-blur-md">
                                            <MapPin size={14} className="text-emerald-500" />
                                            {exp.locationType}
                                        </span>
                                    </div>
                                </div>

                                {/* Open Key Contributions (No Card Box) */}
                                <div className="space-y-3 pl-4 border-l-2 border-blue-500/30">
                                    <h4 className="text-[11px] font-black uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
                                        Key Contributions &amp; Delivery
                                    </h4>
                                    <ul className="space-y-2.5">
                                        {exp.highlights.map((item, hIdx) => (
                                            <motion.li
                                                key={hIdx}
                                                initial={{ opacity: 0, x: -16 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                viewport={{ once: true, amount: 0.3 }}
                                                transition={{
                                                    duration: 0.45,
                                                    delay: hIdx * 0.08,
                                                }}
                                                className="flex items-start gap-3 text-sm sm:text-base font-semibold text-slate-700 dark:text-slate-200 leading-relaxed"
                                            >
                                                <CheckCircle2
                                                    size={17}
                                                    className="text-blue-600 dark:text-sky-400 mt-1 flex-shrink-0"
                                                />
                                                <span>{item}</span>
                                            </motion.li>
                                        ))}
                                    </ul>
                                </div>

                                {/* 3D Floating Tech Pills */}
                                <div className="space-y-3 pt-2">
                                    <div className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
                                        <Code2 size={14} className="text-blue-500" />
                                        <span>Technologies &amp; Craft</span>
                                    </div>

                                    <div className="flex flex-wrap gap-2.5 sm:gap-3">
                                        {exp.skills.map((skill, sIdx) => (
                                            <motion.span
                                                key={sIdx}
                                                initial={
                                                    shouldReduceMotion
                                                        ? { opacity: 0 }
                                                        : { opacity: 0, y: 16 }
                                                }
                                                whileInView={
                                                    shouldReduceMotion
                                                        ? { opacity: 1 }
                                                        : { opacity: 1, y: 0 }
                                                }
                                                viewport={{ once: true, amount: 0.2 }}
                                                transition={{
                                                    duration: 0.45,
                                                    delay: sIdx * 0.05,
                                                }}
                                                whileHover={
                                                    shouldReduceMotion
                                                        ? undefined
                                                        : {
                                                              y: -5,
                                                              scale: 1.06
                                                          }
                                                }
                                                className="px-4 py-2 rounded-full bg-white/90 dark:bg-white/[0.05] border border-black/10 dark:border-white/10 text-blue-700 dark:text-sky-300 text-[11px] sm:text-xs font-black uppercase tracking-wider shadow-[0_10px_25px_-10px_rgba(37,99,235,0.28)] backdrop-blur-md cursor-default will-change-transform"
                                            >
                                                {skill}
                                            </motion.span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
