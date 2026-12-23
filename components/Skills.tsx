// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import {
//     Code2, Server, Wrench, Lightbulb, Sparkles,
//     MessageSquare, Users, Brain, Clock, Target, LayoutGrid
// } from "lucide-react";
// import {
//     SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiJavascript, SiHtml5,
//     SiNodedotjs, SiExpress, SiMongodb, SiPostgresql,
//     SiGithub, SiPostman, SiVercel, SiFigma, SiPrisma, SiBootstrap, SiFirebase, SiRender
// } from "react-icons/si";
// import { VscVscode } from "react-icons/vsc";
// import { RiShieldKeyholeLine } from "react-icons/ri";
// import { TbApi } from "react-icons/tb";
// import { motion } from "framer-motion";

// const skillCategories = [
//     {
//         title: "Frontend Development",
//         icon: Code2,
//         skills: [
//             { name: "React.js", icon: SiReact, color: "text-[#61DAFB]" },
//             { name: "Next.js", icon: SiNextdotjs, color: "text-black dark:text-white" },
//             { name: "TypeScript", icon: SiTypescript, color: "text-[#3178C6]" },
//             { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-[#06B6D4]" },
//             { name: "ShadCN UI", icon: LayoutGrid, color: "text-violet-600 dark:text-violet-400" },
//             { name: "Bootstrap", icon: SiBootstrap, color: "text-[#7952B3]" },
//             { name: "JavaScript (ES6+)", icon: SiJavascript, color: "text-[#F7DF1E]" },
//             { name: "HTML5 / CSS3", icon: SiHtml5, color: "text-[#E34F26]" },
//         ],
//         color: "text-blue-600 dark:text-blue-400",
//         bg: "bg-blue-500/10 dark:bg-blue-500/5",
//         border: "hover:border-blue-500/40 dark:hover:border-blue-400/40"
//     },
//     {
//         title: "Backend Development",
//         icon: Server,
//         skills: [
//             { name: "Node.js", icon: SiNodedotjs, color: "text-[#339933]" },
//             { name: "Express.js", icon: SiExpress, color: "text-black dark:text-white" },
//             { name: "Next Auth", icon: RiShieldKeyholeLine, color: "text-[#A855F7]" },
//             { name: "MongoDB", icon: SiMongodb, color: "text-[#47A248]" },
//             { name: "PostgreSQL", icon: SiPostgresql, color: "text-[#4169E1]" },
//             { name: "Prisma", icon: SiPrisma, color: "text-[#2D3748] dark:text-white" },
//             { name: "REST APIs", icon: TbApi, color: "text-[#FF5733]" },
//         ],
//         color: "text-emerald-600 dark:text-emerald-400",
//         bg: "bg-emerald-500/10 dark:bg-emerald-500/5",
//         border: "hover:border-emerald-500/40 dark:hover:border-emerald-400/40"
//     },
//     {
//         title: "Tools & DevOps",
//         icon: Wrench,
//         skills: [
//             { name: "Git / GitHub", icon: SiGithub, color: "text-[#F05032]" },
//             { name: "VS Code", icon: VscVscode, color: "text-[#007ACC]" },
//             { name: "Postman", icon: SiPostman, color: "text-[#FF6C37]" },
//             { name: "Vercel", icon: SiVercel, color: "text-black dark:text-white" },
//             { name: "Firebase", icon: SiFirebase, color: "text-[#FFCA28]" },
//             { name: "Render", icon: SiRender, color: "text-[#46E3B7]" },
//             { name: "Figma", icon: SiFigma, color: "text-[#F24E1E]" },
//         ],
//         color: "text-orange-600 dark:text-orange-400",
//         bg: "bg-orange-500/10 dark:bg-orange-500/5",
//         border: "hover:border-orange-500/40 dark:hover:border-orange-400/40"
//     },
//     {
//         title: "Soft Skills",
//         icon: Lightbulb,
//         skills: [
//             { name: "Communication", icon: MessageSquare, color: "text-purple-500" },
//             { name: "Teamwork", icon: Users, color: "text-blue-500" },
//             { name: "Problem Solving", icon: Brain, color: "text-pink-500" },
//             { name: "Time Management", icon: Clock, color: "text-orange-500" },
//             { name: "Leadership", icon: Target, color: "text-red-500" },
//         ],
//         color: "text-purple-600 dark:text-purple-400",
//         bg: "bg-purple-500/10 dark:bg-purple-500/5",
//         border: "hover:border-purple-500/40 dark:hover:border-purple-400/40"
//     }
// ];

// export function Skills() {
//     const containerVariants = {
//         hidden: { opacity: 0 },
//         visible: {
//             opacity: 1,
//             transition: {
//                 staggerChildren: 0.12,
//                 delayChildren: 0.05
//             }
//         }
//     };

//     const cardVariants = {
//         hidden: { opacity: 0, y: 28, scale: 0.98 },
//         visible: {
//             opacity: 1,
//             y: 0,
//             scale: 1,
//             transition: {
//                 duration: 0.7,
//                 ease: [0.22, 1, 0.36, 1] as const
//             }
//         }
//     };

//     return (
//         <section id="skills" className="py-24 sm:py-32 px-4 sm:px-6 relative bg-secondary/20 dark:bg-[#020617]/50 overflow-hidden">
//             {/* Ambient Background Glow */}
//             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-600/5 rounded-full blur-[140px] pointer-events-none -z-10" />

//             <div className="max-w-7xl mx-auto z-10 relative">
//                 <motion.div 
//                     initial={{ opacity: 0, y: -16 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     viewport={{ once: true, amount: 0.3 }}
//                     transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
//                     className="text-center mb-16 sm:mb-24 space-y-4"
//                 >
//                     <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-purple-500/20 bg-white/60 dark:bg-white/5 backdrop-blur-md shadow-lg shadow-purple-500/5 text-purple-600 dark:text-purple-400 text-[10px] font-black uppercase tracking-[0.3em]">
//                         <Sparkles size={14} /> Technical Arsenal
//                     </div>
//                     <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter uppercase bg-clip-text text-transparent bg-gradient-to-b from-black to-black/20  dark:from-white dark:to-white/20">
//                         My <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-purple-400 dark:to-blue-400">Skills.</span>
//                     </h2>
//                     <p className="text-muted-foreground font-semibold text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
//                         A curated collection of technologies and modern tools I leverage to build robust digital solutions.
//                     </p>
//                 </motion.div>

//                 <motion.div 
//                     variants={containerVariants}
//                     initial="hidden"
//                     whileInView="visible"
//                     viewport={{ once: true, amount: 0.1 }}
//                     className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
//                 >
//                     {skillCategories.map((category, idx) => (
//                         <motion.div
//                             key={idx}
//                             variants={cardVariants}
//                             whileHover={{ y: -8, transition: { type: "spring", stiffness: 260, damping: 22 } }}
//                             className={`group p-6 sm:p-8 lg:p-10 rounded-[2rem] sm:rounded-[2.5rem] bg-white/70 dark:bg-[#0a0f1d]/80 backdrop-blur-xl border border-black/5 dark:border-white/10 ${category.border} transition-colors duration-300 shadow-xl shadow-purple-500/5 relative overflow-hidden`}
//                         >
//                             <div className={`absolute top-0 right-0 p-32 rounded-full ${category.bg} blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-out pointer-events-none`} />

//                             <div className="flex items-center gap-4 sm:gap-5 mb-8 relative z-10">
//                                 <div className={`w-14 sm:w-16 h-14 sm:h-16 rounded-2xl bg-purple-500/10 flex items-center justify-center ${category.color} transition-transform duration-500 ease-out group-hover:scale-110`}>
//                                     <category.icon size={28} />
//                                 </div>
//                                 <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-foreground">
//                                     {category.title}
//                                 </h3>
//                             </div>

//                             <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 relative z-10">
//                                 {category.skills.map((skill: any, i) => (
//                                     <motion.div
//                                         key={i}
//                                         whileHover={{ scale: 1.03, x: 4 }}
//                                         transition={{ type: "spring", stiffness: 320, damping: 24, mass: 0.6 }}
//                                         className="flex items-center gap-3 p-3 rounded-xl bg-black/[0.02] dark:bg-white/[0.03] border border-black/5 dark:border-white/5 hover:bg-white dark:hover:bg-white/10 transition-colors duration-300 cursor-default"
//                                     >
//                                         <div className={`p-2 rounded-lg bg-white dark:bg-white/5 ${skill.color} shadow-sm flex-shrink-0`}>
//                                             <skill.icon size={18} />
//                                         </div>
//                                         <span className="font-bold text-xs sm:text-sm text-foreground/90 truncate">
//                                             {skill.name}
//                                         </span>
//                                     </motion.div>
//                                 ))}
//                             </div>
//                         </motion.div>
//                     ))}
//                 </motion.div>
//             </div>
//         </section>
//     );
// }

"use client";

import React, { useState } from "react";
import {
    Code2,
    Server,
    Wrench,
    Lightbulb,
    Sparkles,
    MessageSquare,
    Users,
    Brain,
    Clock,
    Target,
    LayoutGrid,
    LucideIcon,
} from "lucide-react";
import {
    SiReact,
    SiNextdotjs,
    SiTypescript,
    SiTailwindcss,
    SiJavascript,
    SiHtml5,
    SiNodedotjs,
    SiExpress,
    SiMongodb,
    SiPostgresql,
    SiGithub,
    SiPostman,
    SiVercel,
    SiFigma,
    SiPrisma,
    SiBootstrap,
    SiFirebase,
    SiRender,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { RiShieldKeyholeLine } from "react-icons/ri";
import { TbApi } from "react-icons/tb";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import type { IconType } from "react-icons";

type SkillCategoryId = "all" | "frontend" | "backend" | "tools" | "soft";

interface SkillItem {
    name: string;
    icon: IconType | LucideIcon;
    color: string;
    glow: string;
}

interface SkillCategory {
    id: Exclude<SkillCategoryId, "all">;
    title: string;
    tagline: string;
    icon: LucideIcon;
    accentText: string;
    accentGradient: string;
    skills: SkillItem[];
}

const skillCategories: SkillCategory[] = [
    {
        id: "frontend",
        title: "Frontend Development",
        tagline: "Responsive interfaces, motion & type-safe UI architecture",
        icon: Code2,
        accentText: "text-blue-600 dark:text-blue-400",
        accentGradient: "from-blue-500 to-cyan-500",
        skills: [
            { name: "React.js", icon: SiReact, color: "text-[#087ea4] dark:text-[#61DAFB]", glow: "hover:shadow-[0_14px_30px_-8px_rgba(97,218,251,0.45)]" },
            { name: "Next.js", icon: SiNextdotjs, color: "text-slate-900 dark:text-white", glow: "hover:shadow-[0_14px_30px_-8px_rgba(148,163,184,0.4)]" },
            { name: "TypeScript", icon: SiTypescript, color: "text-[#3178C6] dark:text-[#60a5fa]", glow: "hover:shadow-[0_14px_30px_-8px_rgba(49,120,198,0.45)]" },
            { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-[#0284c7] dark:text-[#38bdf8]", glow: "hover:shadow-[0_14px_30px_-8px_rgba(6,182,212,0.45)]" },
            { name: "ShadCN UI", icon: LayoutGrid, color: "text-violet-600 dark:text-violet-400", glow: "hover:shadow-[0_14px_30px_-8px_rgba(139,92,246,0.45)]" },
            { name: "Bootstrap", icon: SiBootstrap, color: "text-[#7952B3] dark:text-[#a78bfa]", glow: "hover:shadow-[0_14px_30px_-8px_rgba(121,82,179,0.45)]" },
            { name: "JavaScript (ES6+)", icon: SiJavascript, color: "text-[#ca8a04] dark:text-[#F7DF1E]", glow: "hover:shadow-[0_14px_30px_-8px_rgba(247,223,30,0.4)]" },
            { name: "HTML5 / CSS3", icon: SiHtml5, color: "text-[#E34F26]", glow: "hover:shadow-[0_14px_30px_-8px_rgba(227,79,38,0.45)]" },
        ],
    },
    {
        id: "backend",
        title: "Backend Development",
        tagline: "Scalable APIs, authentication & relational / NoSQL databases",
        icon: Server,
        accentText: "text-cyan-600 dark:text-cyan-400",
        accentGradient: "from-cyan-500 to-sky-500",
        skills: [
            { name: "Node.js", icon: SiNodedotjs, color: "text-[#2c7a2c] dark:text-[#4ade80]", glow: "hover:shadow-[0_14px_30px_-8px_rgba(51,153,51,0.45)]" },
            { name: "Express.js", icon: SiExpress, color: "text-slate-900 dark:text-white", glow: "hover:shadow-[0_14px_30px_-8px_rgba(148,163,184,0.4)]" },
            { name: "Next Auth", icon: RiShieldKeyholeLine, color: "text-[#9333ea] dark:text-[#A855F7]", glow: "hover:shadow-[0_14px_30px_-8px_rgba(168,85,247,0.45)]" },
            { name: "MongoDB", icon: SiMongodb, color: "text-[#2c7a2c] dark:text-[#47A248]", glow: "hover:shadow-[0_14px_30px_-8px_rgba(71,162,72,0.45)]" },
            { name: "PostgreSQL", icon: SiPostgresql, color: "text-[#336791] dark:text-[#60a5fa]", glow: "hover:shadow-[0_14px_30px_-8px_rgba(65,105,225,0.45)]" },
            { name: "Prisma", icon: SiPrisma, color: "text-slate-800 dark:text-white", glow: "hover:shadow-[0_14px_30px_-8px_rgba(148,163,184,0.4)]" },
            { name: "REST APIs", icon: TbApi, color: "text-[#ea580c] dark:text-[#fb923c]", glow: "hover:shadow-[0_14px_30px_-8px_rgba(255,87,51,0.45)]" },
        ],
    },
    {
        id: "tools",
        title: "Tools & DevOps",
        tagline: "Version control, API testing, cloud deployment & UI prototyping",
        icon: Wrench,
        accentText: "text-indigo-600 dark:text-indigo-400",
        accentGradient: "from-indigo-500 to-blue-500",
        skills: [
            { name: "Git / GitHub", icon: SiGithub, color: "text-[#F05032]", glow: "hover:shadow-[0_14px_30px_-8px_rgba(240,80,50,0.45)]" },
            { name: "VS Code", icon: VscVscode, color: "text-[#007ACC] dark:text-[#38bdf8]", glow: "hover:shadow-[0_14px_30px_-8px_rgba(0,122,204,0.45)]" },
            { name: "Postman", icon: SiPostman, color: "text-[#FF6C37]", glow: "hover:shadow-[0_14px_30px_-8px_rgba(255,108,55,0.45)]" },
            { name: "Vercel", icon: SiVercel, color: "text-slate-900 dark:text-white", glow: "hover:shadow-[0_14px_30px_-8px_rgba(148,163,184,0.4)]" },
            { name: "Firebase", icon: SiFirebase, color: "text-[#d97706] dark:text-[#FFCA28]", glow: "hover:shadow-[0_14px_30px_-8px_rgba(255,202,40,0.45)]" },
            { name: "Render", icon: SiRender, color: "text-[#0d9488] dark:text-[#46E3B7]", glow: "hover:shadow-[0_14px_30px_-8px_rgba(70,227,183,0.45)]" },
            { name: "Figma", icon: SiFigma, color: "text-[#F24E1E]", glow: "hover:shadow-[0_14px_30px_-8px_rgba(242,78,30,0.45)]" },
        ],
    },
    {
        id: "soft",
        title: "Soft Skills",
        tagline: "Cross-functional collaboration, ownership & structured thinking",
        icon: Lightbulb,
        accentText: "text-sky-600 dark:text-sky-400",
        accentGradient: "from-blue-600 to-cyan-500",
        skills: [
            { name: "Communication", icon: MessageSquare, color: "text-blue-600 dark:text-sky-400", glow: "hover:shadow-[0_14px_30px_-8px_rgba(37,99,235,0.45)]" },
            { name: "Teamwork", icon: Users, color: "text-sky-600 dark:text-blue-400", glow: "hover:shadow-[0_14px_30px_-8px_rgba(59,130,246,0.45)]" },
            { name: "Problem Solving", icon: Brain, color: "text-cyan-600 dark:text-cyan-400", glow: "hover:shadow-[0_14px_30px_-8px_rgba(6,182,212,0.45)]" },
            { name: "Time Management", icon: Clock, color: "text-orange-600 dark:text-orange-400", glow: "hover:shadow-[0_14px_30px_-8px_rgba(249,115,22,0.45)]" },
            { name: "Leadership", icon: Target, color: "text-rose-600 dark:text-rose-400", glow: "hover:shadow-[0_14px_30px_-8px_rgba(244,63,94,0.45)]" },
        ],
    },
];

const marqueeCoreStack: { name: string; icon: IconType; color: string }[] = [
    { name: "React.js", icon: SiReact, color: "text-[#087ea4] dark:text-[#61DAFB]" },
    { name: "Next.js", icon: SiNextdotjs, color: "text-slate-900 dark:text-white" },
    { name: "TypeScript", icon: SiTypescript, color: "text-[#3178C6] dark:text-[#60a5fa]" },
    { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-[#0284c7] dark:text-[#38bdf8]" },
    { name: "Node.js", icon: SiNodedotjs, color: "text-[#2c7a2c] dark:text-[#4ade80]" },
    { name: "Express.js", icon: SiExpress, color: "text-slate-900 dark:text-white" },
    { name: "PostgreSQL", icon: SiPostgresql, color: "text-[#336791] dark:text-[#60a5fa]" },
    { name: "MongoDB", icon: SiMongodb, color: "text-[#2c7a2c] dark:text-[#47A248]" },
    { name: "Prisma", icon: SiPrisma, color: "text-slate-800 dark:text-white" },
];

const filterTabs: { id: SkillCategoryId; label: string }[] = [
    { id: "all", label: "All Skills" },
    { id: "frontend", label: "Frontend" },
    { id: "backend", label: "Backend" },
    { id: "tools", label: "Tools & DevOps" },
    { id: "soft", label: "Soft Skills" },
];

export function Skills() {
    const [activeFilter, setActiveFilter] = useState<SkillCategoryId>("all");
    const shouldReduceMotion = useReducedMotion();

    const visibleCategories =
        activeFilter === "all"
            ? skillCategories
            : skillCategories.filter((cat) => cat.id === activeFilter);

    return (
        <section
            id="skills"
            className="py-24 sm:py-32 px-4 sm:px-6 relative overflow-hidden bg-slate-50/70 dark:bg-[#020617]/60"
        >
            {/* 3D Perspective Grid & Ambient Depth Orbs */}
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(to_right,rgba(37,99,235,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(37,99,235,0.035)_1px,transparent_1px)] bg-[size:52px_52px] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_40%,#000_35%,transparent_100%)] pointer-events-none -z-10"
            />
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[720px] h-[420px] bg-blue-600/10 dark:bg-blue-500/10 rounded-full blur-[150px] pointer-events-none -z-10" />

            <div className="max-w-7xl mx-auto z-10 relative">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                    className="text-center mb-12 sm:mb-16 space-y-4"
                >
                    <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-blue-500/25 bg-white/80 dark:bg-white/5 backdrop-blur-md shadow-lg shadow-blue-500/5 text-blue-600 dark:text-sky-400 text-[10px] font-black uppercase tracking-[0.3em]">
                        <Sparkles size={14} /> Technical Skills
                    </div>
                    <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter uppercase bg-clip-text text-transparent bg-gradient-to-b from-slate-900 to-slate-900/35 dark:from-white dark:to-white/25">
                        My{" "}
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-500 dark:to-cyan-300">
                            Skills.
                        </span>
                    </h2>
                    <p className="text-slate-600 dark:text-slate-300 font-semibold text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                        Production-ready technologies, and fundamentals across the full stack.
                    </p>
                </motion.div>

               

                {/* Interactive Category Filter Pills */}
                <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-14 sm:mb-20">
                    {filterTabs.map((tab) => {
                        const isActive = activeFilter === tab.id;
                        return (
                            <button
                                key={tab.id}
                                type="button"
                                onClick={() => setActiveFilter(tab.id)}
                                className={`relative px-4 sm:px-5 py-2.5 rounded-full text-[11px] sm:text-xs font-black uppercase tracking-widest transition-colors ${
                                    isActive
                                        ? "text-white"
                                        : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-white/70 dark:bg-white/5 border border-black/10 dark:border-white/10"
                                }`}
                            >
                                {isActive && (
                                    <motion.span
                                        layoutId="skills-active-pill"
                                        transition={{ type: "spring", stiffness: 340, damping: 28 }}
                                        className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 shadow-lg shadow-blue-600/25"
                                    />
                                )}
                                <span className="relative z-10">{tab.label}</span>
                            </button>
                        );
                    })}
                </div>

                {/* Open 3D Architectural Bands (NO Cards) */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeFilter}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.35 }}
                        className="divide-y divide-black/10 dark:divide-white/10"
                    >
                        {visibleCategories.map((category, catIdx) => (
                            <div
                                key={category.id}
                                className="py-10 sm:py-12 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
                            >
                                {/* Category Identity Column (Open Editorial, No Card Box) */}
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, amount: 0.25 }}
                                    transition={{ duration: 0.6, delay: catIdx * 0.05 }}
                                    className="lg:col-span-4 flex items-start gap-4"
                                >
                                    <div className="relative w-14 h-14 sm:w-[60px] sm:h-[60px] flex items-center justify-center flex-shrink-0 [perspective:600px]">

                                    {/* Mini Tilted Orbital Ring */}
                                        {!shouldReduceMotion && (
                                            <motion.span
                                                aria-hidden="true"
                                                animate={{ rotateZ: 360 }}
                                                transition={{
                                                    duration: 8 + catIdx * 1.5,
                                                    repeat: Infinity,
                                                    ease: "linear",
                                                }}
                                                style={{ transform: "rotateX(65deg)" }}
                                                className="absolute inset-0 rounded-full border border-dashed border-sky-400/55 "
                                            />
                                        )}


                                    <motion.div
                                        whileHover={
                                            shouldReduceMotion
                                                ? undefined
                                                : { scale: 1.08 }
                                        }
                                        transition={{ type: "spring", stiffness: 260, damping: 18 }}
                                        className={`w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-gradient-to-br ${category.accentGradient} p-[1.5px] shadow-lg flex-shrink-0 [perspective:600px]`}
                                    >
                                        <div className="w-full h-full rounded-full bg-white dark:bg-[#090d16] flex items-center justify-center">
                                            <category.icon size={22} className={category.accentText} />
                                        </div>
                                    </motion.div>
                                    </div>

                                    <div className="space-y-1.5">
                                        
                                        <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-slate-900 dark:text-white">
                                            {category.title}
                                        </h3>
                                        <p className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm">
                                            {category.tagline}
                                        </p>
                                    </div>
                                </motion.div>

                                {/* 3D Interactive Floating Skill Pills (No Card Grid) */}
                                <div className="lg:col-span-8 flex flex-wrap gap-3 sm:gap-4">
                                    {category.skills.map((skill, idx) => (
                                        <motion.div
                                            key={skill.name}
                                            initial={
                                                shouldReduceMotion
                                                    ? { opacity: 0 }
                                                    : { opacity: 0, y: 22, scale: 0.92 }
                                            }
                                            whileInView={
                                                shouldReduceMotion
                                                    ? { opacity: 1 }
                                                    : { opacity: 1, y: 0, scale: 1 }
                                            }
                                            viewport={{ once: true, amount: 0.15 }}
                                            transition={{
                                                duration: 0.5,
                                                delay: Math.min(idx * 0.045, 0.35),
                                                ease: [0.22, 1, 0.36, 1],
                                            }}
                                            whileHover={
                                                shouldReduceMotion
                                                    ? undefined
                                                    : {
                                                          y: -6,
                                                          scale: 1.06
                                                      }
                                            }
                                            whileTap={{ scale: 0.96 }}
                                            className={`group relative inline-flex items-center gap-3 pl-2 pr-4 sm:pr-5 py-2 sm:py-2.5 rounded-full bg-white/90 dark:bg-[#0b1222]/90 border border-black/10 dark:border-white/10 ring-1 ring-inset ring-white/70 dark:ring-white/10 shadow-[0_12px_28px_-12px_rgba(15,23,42,0.18)] dark:shadow-[0_14px_30px_-12px_rgba(0,0,0,0.65)] backdrop-blur-md cursor-default will-change-transform transition-shadow duration-300 ${skill.glow}`}
                                        >
                                            {/* 3D Icon Orb */}
                                            <span
                                                className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-slate-100 dark:bg-white/[0.06] border border-black/5 dark:border-white/10 flex items-center justify-center ${skill.color} shadow-inner group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300 flex-shrink-0`}
                                            >
                                                <skill.icon className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                                            </span>

                                            <span className="text-xs sm:text-sm font-extrabold tracking-tight text-slate-800 dark:text-slate-100 whitespace-nowrap">
                                                {skill.name}
                                            </span>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
}
