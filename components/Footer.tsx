"use client";

import { Github, Linkedin, Mail, ArrowUp, Download } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="py-20 px-4 sm:px-6 bg-background border-t border-black/5 dark:border-white/10 relative overflow-hidden">
            <div className="max-w-7xl mx-auto flex flex-col items-center text-center space-y-12">

                {/* Brand / Name Header */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="space-y-6 w-full overflow-hidden"
                >
                    <h2 className="text-[12vw] md:text-[8vw] font-black leading-none bg-clip-text text-transparent bg-gradient-to-b from-black to-black/20  dark:from-white dark:to-white/10 opacity-20 hover:opacity-100 transition-opacity duration-700 select-none">
                        SHARMIN AKTER REKA
                    </h2>

                    {/* Infinite Looping Ticker with Framer Motion */}
                    <div className="flex whitespace-nowrap overflow-hidden py-2">
                        <motion.div 
                            animate={{ x: ["0%", "-50%"] }}
                            transition={{ repeat: Infinity, ease: "linear", duration: 25 }}
                            className="flex text-xl sm:text-3xl font-black uppercase text-purple-600/30 dark:text-purple-400/30"
                        >
                            {[1, 2].map((i) => (
                                <span key={i} className="flex items-center gap-8 mr-8">
                                    Frontend Developer <span className="text-foreground/20">•</span> MERN Stack Developer <span className="text-foreground/20">•</span> Full-Stack Developer <span className="text-foreground/20">•</span>
                                </span>
                            ))}
                        </motion.div>
                    </div>
                </motion.div>

                {/* Resume Download CTA */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href="/Full Stack Developer Resume.pdf"
                        download
                        className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-purple-600 hover:bg-purple-700 text-white font-black uppercase tracking-widest text-xs transition-colors shadow-lg shadow-purple-600/30"
                    >
                        <Download size={16} /> Download Resume
                    </motion.a>
                </motion.div>

                {/* Footer Quick Links */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="flex flex-wrap justify-center gap-6 sm:gap-12"
                >
                    {["Home", "About", "Skills", "Experience", "Education", "Projects", "Hire-Me", "Contact"].map((item) => (
                        <Link
                            key={item}
                            href={item === "Home" ? "/" : `#${item.toLowerCase()}`}
                            className="text-xs font-black uppercase tracking-[0.25em] text-muted-foreground hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                        >
                            {item}
                        </Link>
                    ))}
                </motion.div>

                {/* Social Links & Copyright */}
                <motion.div 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="w-full pt-10 border-t border-black/5 dark:border-white/10 flex flex-col md:flex-row justify-between items-center gap-6"
                >
                    <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground order-2 lg:order-1">
                        © {new Date().getFullYear()} Sharmin Akter Reka. All rights reserved.
                    </h3>

                    <div className="flex gap-8 order-1 lg:order-2">
                        {[
                            { icon: Github, href: "https://github.com/Rika4698" },
                            { icon: Linkedin, href: "https://www.linkedin.com/in/sharmin-rika/" },
                            { icon: Mail, href: "mailto:rekasharmin46@gmail.com" }
                        ].map((social, idx) => (
                            <motion.a
                                key={idx}
                                whileHover={{ scale: 1.1, y: -2 }}
                                whileTap={{ scale: 0.9 }}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-600 dark:text-purple-400 hover:bg-purple-600 hover:text-white dark:hover:text-white transition-colors shadow-sm"
                            >
                                <social.icon size={18} />
                            </motion.a>
                        ))}
                    </div>

                    <div className="order-3 flex items-center justify-center">
                        <button
                            onClick={scrollToTop}
                            className="group flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                        >
                            Back to Top <ArrowUp size={14} className="group-hover:-translate-y-1 transition-transform" />
                        </button>
                    </div>
                </motion.div>
            </div>
        </footer>
    );
}

