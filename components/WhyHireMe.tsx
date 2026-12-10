"use client";

import { Rocket, ShieldCheck, Zap, Target, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const strengths = [
    {
        icon: Rocket,
        title: "Adaptive Learner",
        description: "Continuously adapting to evolving technologies, with a focus on modern web development practices and industry trends.",
        color: "text-orange-600 dark:text-orange-400"
    },
    {
        icon: ShieldCheck,
        title: "Clean Code",
        description: "Excellence in writing maintainable, scalable, and highly optimized code architectures.",
        color: "text-emerald-600 dark:text-emerald-400"
    },
    {
        icon: Zap,
        title: "UI/UX Focused",
        description: "Proficient in designing responsive, accessible, and user-centric web interfaces that balance functionality with aesthetics.",
        color: "text-blue-600 dark:text-blue-400"
    },
    {
        icon: Target,
        title: "Team-oriented",
        description: "Excellent communication skills and ability to work collaboratively in team environments while meeting deadlines.",
        color: "text-purple-600 dark:text-purple-400"
    }
];

export function WhyHireMe() {
    return (
        <section id="hire-me" className="py-24 sm:py-32 px-4 sm:px-6 relative overflow-hidden bg-secondary/20 dark:bg-[#020617]/50">
            {/* Background lighting */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-600/10 dark:bg-purple-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />

            <div className="max-w-7xl mx-auto z-10 relative">
                <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="text-center mb-16 sm:mb-24 space-y-4"
                >
                    <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-purple-500/20 bg-white/60 dark:bg-white/5 backdrop-blur-md shadow-lg shadow-purple-500/5 text-purple-600 dark:text-purple-400 text-[10px] font-black uppercase tracking-[0.3em]">
                        <Sparkles size={14} /> Commitment to Excellence
                    </div>
                    <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter uppercase bg-clip-text text-transparent bg-gradient-to-b from-black to-black/20  dark:from-white dark:to-white/20">
                        Why Choose <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-purple-400 dark:to-blue-400">Me?</span>
                    </h2>
                    <p className="text-muted-foreground font-semibold text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                        Combining technical expertise with a creative mindset to deliver high-impact digital experiences.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                    {strengths.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                            whileHover={{ y: -6, transition: { duration: 0.3 } }}
                            className="group p-8 rounded-[2rem] bg-white/80 dark:bg-[#0a0f1d]/80 backdrop-blur-xl border border-black/5 dark:border-white/10 hover:border-purple-500/40 transition-colors flex flex-col items-center text-center shadow-xl shadow-purple-500/5 relative overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-b from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                            <div className={`w-14 sm:w-16 h-14 sm:h-16 rounded-2xl bg-purple-500/10 flex items-center justify-center ${item.color} group-hover:scale-110 transition-transform duration-300 shadow-sm mb-6`}>
                                <item.icon size={28} />
                            </div>

                            <h3 className="text-lg sm:text-xl font-black mb-3 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors uppercase tracking-tight relative z-10">
                                {item.title}
                            </h3>
                            <p className="text-muted-foreground text-xs sm:text-sm font-semibold leading-relaxed relative z-10">
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

