/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import {
    Code2, Server, Wrench, Lightbulb, Sparkles,
    MessageSquare, Users, Brain, Clock, Target, LayoutGrid
} from "lucide-react";
import {
    SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiJavascript, SiHtml5,
    SiNodedotjs, SiExpress, SiMongodb, SiPostgresql,
    SiGithub, SiPostman, SiVercel, SiFigma, SiPrisma, SiBootstrap, SiFirebase, SiRender
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { RiShieldKeyholeLine } from "react-icons/ri";
import { TbApi } from "react-icons/tb";
import { motion } from "framer-motion";

const skillCategories = [
    {
        title: "Frontend Development",
        icon: Code2,
        skills: [
            { name: "React.js", icon: SiReact, color: "text-[#61DAFB]" },
            { name: "Next.js", icon: SiNextdotjs, color: "text-black dark:text-white" },
            { name: "TypeScript", icon: SiTypescript, color: "text-[#3178C6]" },
            { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-[#06B6D4]" },
            { name: "ShadCN UI", icon: LayoutGrid, color: "text-violet-600 dark:text-violet-400" },
            { name: "Bootstrap", icon: SiBootstrap, color: "text-[#7952B3]" },
            { name: "JavaScript (ES6+)", icon: SiJavascript, color: "text-[#F7DF1E]" },
            { name: "HTML5 / CSS3", icon: SiHtml5, color: "text-[#E34F26]" },
        ],
        color: "text-blue-600 dark:text-blue-400",
        bg: "bg-blue-500/10 dark:bg-blue-500/5",
        border: "hover:border-blue-500/40 dark:hover:border-blue-400/40"
    },
    {
        title: "Backend Development",
        icon: Server,
        skills: [
            { name: "Node.js", icon: SiNodedotjs, color: "text-[#339933]" },
            { name: "Express.js", icon: SiExpress, color: "text-black dark:text-white" },
            { name: "Next Auth", icon: RiShieldKeyholeLine, color: "text-[#A855F7]" },
            { name: "MongoDB", icon: SiMongodb, color: "text-[#47A248]" },
            { name: "PostgreSQL", icon: SiPostgresql, color: "text-[#4169E1]" },
            { name: "Prisma", icon: SiPrisma, color: "text-[#2D3748] dark:text-white" },
            { name: "REST APIs", icon: TbApi, color: "text-[#FF5733]" },
        ],
        color: "text-emerald-600 dark:text-emerald-400",
        bg: "bg-emerald-500/10 dark:bg-emerald-500/5",
        border: "hover:border-emerald-500/40 dark:hover:border-emerald-400/40"
    },
    {
        title: "Tools & DevOps",
        icon: Wrench,
        skills: [
            { name: "Git / GitHub", icon: SiGithub, color: "text-[#F05032]" },
            { name: "VS Code", icon: VscVscode, color: "text-[#007ACC]" },
            { name: "Postman", icon: SiPostman, color: "text-[#FF6C37]" },
            { name: "Vercel", icon: SiVercel, color: "text-black dark:text-white" },
            { name: "Firebase", icon: SiFirebase, color: "text-[#FFCA28]" },
            { name: "Render", icon: SiRender, color: "text-[#46E3B7]" },
            { name: "Figma", icon: SiFigma, color: "text-[#F24E1E]" },
        ],
        color: "text-orange-600 dark:text-orange-400",
        bg: "bg-orange-500/10 dark:bg-orange-500/5",
        border: "hover:border-orange-500/40 dark:hover:border-orange-400/40"
    },
    {
        title: "Soft Skills",
        icon: Lightbulb,
        skills: [
            { name: "Communication", icon: MessageSquare, color: "text-purple-500" },
            { name: "Teamwork", icon: Users, color: "text-blue-500" },
            { name: "Problem Solving", icon: Brain, color: "text-pink-500" },
            { name: "Time Management", icon: Clock, color: "text-orange-500" },
            { name: "Leadership", icon: Target, color: "text-red-500" },
        ],
        color: "text-purple-600 dark:text-purple-400",
        bg: "bg-purple-500/10 dark:bg-purple-500/5",
        border: "hover:border-purple-500/40 dark:hover:border-purple-400/40"
    }
];

export function Skills() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.12,
                delayChildren: 0.05
            }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 28, scale: 0.98 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1] as const
            }
        }
    };

    return (
        <section id="skills" className="py-24 sm:py-32 px-4 sm:px-6 relative bg-secondary/20 dark:bg-[#020617]/50 overflow-hidden">
            {/* Ambient Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-600/5 rounded-full blur-[140px] pointer-events-none -z-10" />

            <div className="max-w-7xl mx-auto z-10 relative">
                <motion.div 
                    initial={{ opacity: 0, y: -16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="text-center mb-16 sm:mb-24 space-y-4"
                >
                    <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-purple-500/20 bg-white/60 dark:bg-white/5 backdrop-blur-md shadow-lg shadow-purple-500/5 text-purple-600 dark:text-purple-400 text-[10px] font-black uppercase tracking-[0.3em]">
                        <Sparkles size={14} /> Technical Arsenal
                    </div>
                    <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter uppercase bg-clip-text text-transparent bg-gradient-to-b from-black to-black/20  dark:from-white dark:to-white/20">
                        My <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-purple-400 dark:to-blue-400">Skills.</span>
                    </h2>
                    <p className="text-muted-foreground font-semibold text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                        A curated collection of technologies and modern tools I leverage to build robust digital solutions.
                    </p>
                </motion.div>

                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
                >
                    {skillCategories.map((category, idx) => (
                        <motion.div
                            key={idx}
                            variants={cardVariants}
                            whileHover={{ y: -8, transition: { type: "spring", stiffness: 260, damping: 22 } }}
                            className={`group p-6 sm:p-8 lg:p-10 rounded-[2rem] sm:rounded-[2.5rem] bg-white/70 dark:bg-[#0a0f1d]/80 backdrop-blur-xl border border-black/5 dark:border-white/10 ${category.border} transition-colors duration-300 shadow-xl shadow-purple-500/5 relative overflow-hidden`}
                        >
                            <div className={`absolute top-0 right-0 p-32 rounded-full ${category.bg} blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-out pointer-events-none`} />

                            <div className="flex items-center gap-4 sm:gap-5 mb-8 relative z-10">
                                <div className={`w-14 sm:w-16 h-14 sm:h-16 rounded-2xl bg-purple-500/10 flex items-center justify-center ${category.color} transition-transform duration-500 ease-out group-hover:scale-110`}>
                                    <category.icon size={28} />
                                </div>
                                <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-foreground">
                                    {category.title}
                                </h3>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 relative z-10">
                                {category.skills.map((skill: any, i) => (
                                    <motion.div
                                        key={i}
                                        whileHover={{ scale: 1.03, x: 4 }}
                                        transition={{ type: "spring", stiffness: 320, damping: 24, mass: 0.6 }}
                                        className="flex items-center gap-3 p-3 rounded-xl bg-black/[0.02] dark:bg-white/[0.03] border border-black/5 dark:border-white/5 hover:bg-white dark:hover:bg-white/10 transition-colors duration-300 cursor-default"
                                    >
                                        <div className={`p-2 rounded-lg bg-white dark:bg-white/5 ${skill.color} shadow-sm flex-shrink-0`}>
                                            <skill.icon size={18} />
                                        </div>
                                        <span className="font-bold text-xs sm:text-sm text-foreground/90 truncate">
                                            {skill.name}
                                        </span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}