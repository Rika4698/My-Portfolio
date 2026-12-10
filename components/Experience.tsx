/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Calendar, MapPin, Sparkles, Briefcase, Code2 } from "lucide-react";
import { motion } from "framer-motion";

interface ExperienceItem {
    role: string;
    company: string;
    employmentType: string;
    period: string;
    duration: string;
    locationType: string;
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
        skills: ["Web Development", "JavaScript", "GSAP", "HTML5", "CSS3 / Tailwind CSS", "Front Design"],
    }
];

export function Experience() {
    return (
        <section id="experience" className="py-24 sm:py-32 px-4 sm:px-6 relative overflow-hidden bg-background">
            {/* Ambient Lighting */}
            <div className="absolute top-1/3 right-10 w-96 h-96 bg-purple-600/10 dark:bg-purple-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />

            <div className="max-w-7xl mx-auto z-10 relative">
                <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="text-center mb-16 sm:mb-24 space-y-4"
                >
                    <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-purple-500/20 bg-white/60 dark:bg-white/5 backdrop-blur-md shadow-lg shadow-purple-500/5 text-purple-600 dark:text-purple-400 text-[10px] font-black uppercase tracking-[0.3em]">
                        <Briefcase size={14} /> Career Journey
                    </div>
                    <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter uppercase bg-clip-text text-transparent bg-gradient-to-b from-black to-black/20  dark:from-white dark:to-white/20">
                        Work <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-purple-400 dark:to-blue-400">Experience.</span>
                    </h2>
                    <p className="text-muted-foreground font-semibold text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                        My professional journey building modern, high-performance web applications.
                    </p>
                </motion.div>

                <div className="max-w-4xl mx-auto space-y-8">
                    {experienceData.map((exp, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                            className="p-8 sm:p-10 rounded-[2rem] sm:rounded-[2.5rem] bg-white/80 dark:bg-[#0a0f1d]/80 backdrop-blur-xl border border-black/5 dark:border-white/10 shadow-xl shadow-purple-500/5 space-y-6"
                        >
                            <div className="flex flex-col sm:flex-row sm:items-start gap-5">
                                {/* Briefcase Icon Badge */}
                                <div className="w-14 h-14 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-600 dark:text-purple-400 shrink-0 shadow-sm">
                                    <Briefcase size={26} />
                                </div>

                                <div className="flex-grow space-y-4">
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                        <div className="space-y-1">
                                            <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-foreground">
                                                {exp.role}
                                            </h3>
                                            <p className="text-base sm:text-lg font-extrabold text-purple-600 dark:text-purple-400 flex items-center gap-2">
                                                <span>{exp.company}</span>
                                                <span className="text-muted-foreground">•</span>
                                                <span className="text-muted-foreground text-sm mt-1 font-semibold">{exp.employmentType}</span>
                                            </p>
                                        </div>

                                        <div className="flex whitespace-nowrap items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 text-[10px] md:text-xs font-black uppercase tracking-wider w-fit">
                                            <Calendar size={14} />
                                            <span>{exp.period}</span>
                                            <span>({exp.duration})</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-muted-foreground">
                                        <MapPin size={16} className="text-green-500" />
                                        <span>{exp.locationType}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4 space-y-3 border-t border-black/5 dark:border-white/10">
                                <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-foreground/80">
                                    <Code2 size={14} className="text-purple-500" />
                                    <span>Skills & Technologies</span>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    {exp.skills.map((skill, sIdx) => (
                                        <span
                                            key={sIdx}
                                            className="px-3 py-1.5 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20 text-xs font-bold uppercase tracking-wider"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}


