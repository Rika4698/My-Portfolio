// "use client";

// import { Github, Linkedin, Mail, ArrowUp, Download } from "lucide-react";
// import Link from "next/link";
// import { motion } from "framer-motion";

// export function Footer() {
//     const scrollToTop = () => {
//         window.scrollTo({ top: 0, behavior: "smooth" });
//     };

//     return (
//         <footer className="py-20 px-4 sm:px-6 bg-background border-t border-black/5 dark:border-white/10 relative overflow-hidden">
//             <div className="max-w-7xl mx-auto flex flex-col items-center text-center space-y-12">

//                 {/* Brand / Name Header */}
//                 <motion.div 
//                     initial={{ opacity: 0, y: 30 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     viewport={{ once: true }}
//                     transition={{ duration: 0.8, ease: "easeOut" }}
//                     className="space-y-6 w-full overflow-hidden"
//                 >
//                     <h2 className="text-[12vw] md:text-[8vw] font-black leading-none bg-clip-text text-transparent bg-gradient-to-b from-black to-black/20  dark:from-white dark:to-white/10 opacity-20 hover:opacity-100 transition-opacity duration-700 select-none">
//                         SHARMIN AKTER REKA
//                     </h2>

//                     {/* Infinite Looping Ticker with Framer Motion */}
//                     <div className="flex whitespace-nowrap overflow-hidden py-2">
//                         <motion.div 
//                             animate={{ x: ["0%", "-50%"] }}
//                             transition={{ repeat: Infinity, ease: "linear", duration: 25 }}
//                             className="flex text-xl sm:text-3xl font-black uppercase text-purple-600/30 dark:text-purple-400/30"
//                         >
//                             {[1, 2].map((i) => (
//                                 <span key={i} className="flex items-center gap-8 mr-8">
//                                     Frontend Developer <span className="text-foreground/20">•</span> MERN Stack Developer <span className="text-foreground/20">•</span> Full-Stack Developer <span className="text-foreground/20">•</span>
//                                 </span>
//                             ))}
//                         </motion.div>
//                     </div>
//                 </motion.div>

//                 {/* Resume Download CTA */}
//                 <motion.div
//                     initial={{ opacity: 0, scale: 0.9 }}
//                     whileInView={{ opacity: 1, scale: 1 }}
//                     viewport={{ once: true }}
//                     transition={{ duration: 0.5, delay: 0.2 }}
//                 >
//                     <motion.a
//                         whileHover={{ scale: 1.05 }}
//                         whileTap={{ scale: 0.95 }}
//                         href="/Full Stack Developer Resume.pdf"
//                         download
//                         className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-purple-600 hover:bg-purple-700 text-white font-black uppercase tracking-widest text-xs transition-colors shadow-lg shadow-purple-600/30"
//                     >
//                         <Download size={16} /> Download Resume
//                     </motion.a>
//                 </motion.div>

//                 {/* Footer Quick Links */}
//                 <motion.div 
//                     initial={{ opacity: 0, y: 20 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     viewport={{ once: true }}
//                     transition={{ duration: 0.6, delay: 0.3 }}
//                     className="flex flex-wrap justify-center gap-6 sm:gap-12"
//                 >
//                     {["Home", "About", "Skills", "Experience", "Education", "Projects", "Hire-Me", "Contact"].map((item) => (
//                         <Link
//                             key={item}
//                             href={item === "Home" ? "/" : `#${item.toLowerCase()}`}
//                             className="text-xs font-black uppercase tracking-[0.25em] text-muted-foreground hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
//                         >
//                             {item}
//                         </Link>
//                     ))}
//                 </motion.div>

//                 {/* Social Links & Copyright */}
//                 <motion.div 
//                     initial={{ opacity: 0 }}
//                     whileInView={{ opacity: 1 }}
//                     viewport={{ once: true }}
//                     transition={{ duration: 0.8, delay: 0.4 }}
//                     className="w-full pt-10 border-t border-black/5 dark:border-white/10 flex flex-col md:flex-row justify-between items-center gap-6"
//                 >
//                     <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground order-2 lg:order-1">
//                         © {new Date().getFullYear()} Sharmin Akter Reka. All rights reserved.
//                     </h3>

//                     <div className="flex gap-8 order-1 lg:order-2">
//                         {[
//                             { icon: Github, href: "https://github.com/Rika4698" },
//                             { icon: Linkedin, href: "https://www.linkedin.com/in/sharmin-rika/" },
//                             { icon: Mail, href: "mailto:rekasharmin46@gmail.com" }
//                         ].map((social, idx) => (
//                             <motion.a
//                                 key={idx}
//                                 whileHover={{ scale: 1.1, y: -2 }}
//                                 whileTap={{ scale: 0.9 }}
//                                 href={social.href}
//                                 target="_blank"
//                                 rel="noopener noreferrer"
//                                 className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-600 dark:text-purple-400 hover:bg-purple-600 hover:text-white dark:hover:text-white transition-colors shadow-sm"
//                             >
//                                 <social.icon size={18} />
//                             </motion.a>
//                         ))}
//                     </div>

//                     <div className="order-3 flex items-center justify-center">
//                         <button
//                             onClick={scrollToTop}
//                             className="group flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
//                         >
//                             Back to Top <ArrowUp size={14} className="group-hover:-translate-y-1 transition-transform" />
//                         </button>
//                     </div>
//                 </motion.div>
//             </div>
//         </footer>
//     );
// }




"use client";

import { Github, Linkedin, Mail, ArrowUp, Download, Sparkles, ArrowRight, MapPin } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const footerLinks = [
    { name: "Home", href: "#" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Education", href: "#education" },
    { name: "Projects", href: "#projects" },
    // { name: "Why Me", href: "#hire-me" },
    { name: "Reviews", href: "#reviews" },
    { name: "Contact", href: "#contact" },
];

const socialLinks = [
    { icon: Github, href: "https://github.com/Rika4698", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/sharmin-rika/", label: "LinkedIn" },
    { icon: Mail, href: "mailto:rekasharmin46@gmail.com", label: "Email" },
];

const roles = [
    "Front-End Developer",
    "Full-Stack Developer",
    "MERN Stack Developer",
    "Next.js & React",
    "UI / UX Focused",
];

export function Footer() {
    const shouldReduceMotion = useReducedMotion();
    const year = new Date().getFullYear();

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: shouldReduceMotion ? "auto" : "smooth" });
    };

    return (
        <footer className="relative overflow-hidden border-t border-black/10 bg-slate-50/60 px-4 pb-8 pt-20 dark:border-white/10 dark:bg-[#020617] sm:px-6 sm:pt-28">
            {/* Planet-horizon glow */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-64 overflow-hidden">
                <div className="absolute left-1/2 top-0 h-[520px] w-[1100px] max-w-[180vw] -translate-x-1/2 -translate-y-[78%] rounded-full border border-sky-400/30 bg-[radial-gradient(ellipse_at_50%_100%,rgba(56,189,248,0.22),rgba(37,99,235,0.1)_45%,transparent_70%)] shadow-[0_0_90px_rgba(56,189,248,0.25)]" />
            </div>
            <div aria-hidden="true" className="space-grid pointer-events-none absolute inset-0 opacity-60" />

            <div className="relative z-10 mx-auto max-w-7xl">
                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="mx-auto max-w-3xl space-y-6 text-center"
                >
                    <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-white/80 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.25em] text-blue-600 backdrop-blur-md dark:bg-white/5 dark:text-sky-400">
                        <Sparkles size={13} /> Open to opportunities
                    </div>
                    <h2 className="text-3xl font-black leading-tight tracking-tight text-slate-900 dark:text-white sm:text-5xl">
                        Ready to build{" "}
                        <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent dark:from-blue-400 dark:to-cyan-300">
                            your next product
                        </span>{" "}
                        together?
                    </h2>
                    <div className="flex flex-wrap items-center justify-center gap-3.5 pt-1">
                        <motion.a
                            whileHover={shouldReduceMotion ? undefined : { scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.96 }}
                            href="/Full Stack Developer Resume.pdf"
                            download
                            className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-7 py-4 text-[11px] font-black uppercase tracking-widest text-white shadow-[0_14px_30px_-8px_rgba(37,99,235,0.55)]"
                        >
                            <Download size={16} /> Download Resume
                        </motion.a>
                        <motion.a
                            whileHover={shouldReduceMotion ? undefined : { scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.96 }}
                            href="#contact"
                            className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 px-7 py-4 text-[11px] font-black uppercase tracking-widest text-slate-900 backdrop-blur-md transition-colors hover:border-blue-500/50 hover:text-blue-600 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:text-sky-400"
                        >
                            Let&apos;s Connect <ArrowRight size={15} />
                        </motion.a>
                    </div>
                </motion.div>

                {/* Perspective name + role ticker */}
                <div
                    aria-hidden="true"
                    className="mt-16 w-full overflow-hidden sm:mt-20"
                >
                    <motion.p
                        whileHover={
                            shouldReduceMotion
                                ? undefined
                                : { rotateX: 8, scale: 1.02 }
                        }
                        transition={{ type: "spring", stiffness: 220, damping: 20 }}
                        className="select-none bg-gradient-to-b from-slate-900/25 to-transparent bg-clip-text text-center text-[11vw] font-black leading-none tracking-tighter text-transparent dark:from-white/25 sm:text-[9vw] md:text-[7.5vw] hover:from-blue-600 hover:to-cyan-500 dark:hover:from-blue-400 dark:hover:to-cyan-300 transition-all duration-500"
                    >
                        SHARMIN AKTER REKA
                    </motion.p>
                    <div className="mt-4 flex overflow-hidden whitespace-nowrap py-2 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
                        <motion.div
                            animate={shouldReduceMotion ? undefined : { x: ["0%", "-50%"] }}
                            transition={{ repeat: Infinity, ease: "linear", duration: 26 }}
                            className="flex text-base font-black uppercase text-blue-600/40 will-change-transform dark:text-sky-400/40 sm:text-2xl"
                        >
                            {[1, 2].map((copy) => (
                                <span key={copy} className="mr-8 flex items-center gap-8">
                                    {roles.map((role) => (
                                        <span key={role} className="flex items-center gap-8">
                                            {role}
                                            <span className="text-slate-400/40 dark:text-white/20">•</span>
                                        </span>
                                    ))}
                                </span>
                            ))}
                        </motion.div>
                    </div>
                </div>

                {/* Link columns */}
                <div className="mt-14 grid grid-cols-1 gap-10 border-t border-black/10 pt-10 text-center dark:border-white/10 sm:grid-cols-3 sm:text-left">
                    <div className="space-y-3">
                        <p className="text-lg font-black tracking-tight text-slate-900 dark:text-white">
                            Sharmin Akter Reka
                        </p>
                        <p className="mx-auto max-w-xs text-sm font-semibold leading-relaxed text-slate-600 dark:text-slate-400 sm:mx-0">
                            Web developer building fast, accessible and polished interfaces with React,
                            Next.js and the MERN stack.
                        </p>
                        <p className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-400">
                            <MapPin size={13} className="text-blue-500 dark:text-sky-400" /> Dhaka, Bangladesh
                        </p>
                    </div>

                    <nav aria-label="Footer" className="space-y-3">
                        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-600 dark:text-sky-400">
                            Navigate
                        </p>
                        <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm font-bold text-slate-700 dark:text-slate-300">
                            {footerLinks.map((link) => (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        className="transition-colors hover:text-blue-600 dark:hover:text-sky-400"
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="space-y-3">
                        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-600 dark:text-sky-400">
                            Connect
                        </p>
                        <div className="flex items-center justify-center gap-3 sm:justify-start">
                            {socialLinks.map((s) => (
                                <motion.a
                                    key={s.label}
                                    whileHover={shouldReduceMotion ? undefined : { y: -4, scale: 1.08 }}
                                    whileTap={{ scale: 0.94 }}
                                    href={s.href}
                                    target={s.href.startsWith("http") ? "_blank" : undefined}
                                    rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                                    aria-label={s.label}
                                    className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white/80 text-slate-700 shadow-[0_8px_20px_-8px_rgba(37,99,235,0.3)] backdrop-blur-md transition-colors hover:border-blue-500/50 hover:text-blue-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:text-sky-400"
                                >
                                    <s.icon size={18} />
                                </motion.a>
                            ))}
                        </div>
                        <a
                            href="mailto:rekasharmin46@gmail.com"
                            className="block text-sm font-bold text-slate-700 transition-colors hover:text-blue-600 dark:text-slate-300 dark:hover:text-sky-400"
                        >
                            rekasharmin46@gmail.com
                        </a>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="mt-10 flex flex-col items-center justify-between gap-5 border-t border-black/10 pt-6 dark:border-white/10 sm:flex-row">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        © {year} Sharmin Akter Reka. All rights reserved.
                    </p>
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Built with Next.js, Tailwind CSS &amp; Framer Motion
                    </p>
                    <motion.button
                        type="button"
                        onClick={scrollToTop}
                        whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                        whileTap={{ scale: 0.94 }}
                        aria-label="Back to top"
                        className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2.5 text-[10px] font-black uppercase tracking-widest text-blue-700 transition-colors hover:bg-blue-500/20 dark:text-sky-300"
                    >
                        <ArrowUp size={14} className="rocket-hover" /> Back to top
                    </motion.button>
                </div>
            </div>
        </footer>
    );
}
