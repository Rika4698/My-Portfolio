// "use client";

// import { useState, useEffect } from "react";
// import Link from "next/link";
// import { ThemeToggle } from "./ThemeToggle";
// import { Menu, X, ArrowRight, Github, Linkedin, Mail } from "lucide-react";
// import { clsx, type ClassValue } from "clsx";
// import { twMerge } from "tailwind-merge";
// import { motion, AnimatePresence } from "framer-motion";

// function cn(...inputs: ClassValue[]) {
//     return twMerge(clsx(inputs));
// }

// export function Navbar() {
//     const [isScrolled, setIsScrolled] = useState(false);
//     const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

//     useEffect(() => {
//         const handleScroll = () => {
//             setIsScrolled(window.scrollY > 20);
//         };
//         window.addEventListener("scroll", handleScroll);
//         return () => window.removeEventListener("scroll", handleScroll);
//     }, []);

//     const navLinks = [
//         { name: "Home", href: "/" },
//         { name: "About", href: "#about" },
//         { name: "Skills", href: "#skills" },
//         { name: "Experience", href: "#experience" },
//         { name: "Education", href: "#education" },
//         { name: "Projects", href: "#projects" },
//         { name: "Hire-Me", href: "#hire-me" },
//         { name: "Contact", href: "#contact" },
//     ];

//     return (
//         <>
//             <motion.nav
//                 initial={{ y: -50, opacity: 0 }}
//                 animate={{ y: 0, opacity: 1 }}
//                 transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
//                 className={cn(
//                     "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 py-4 md:px-12",
//                     isScrolled
//                         ? "bg-white/70 dark:bg-[#020617]/80 backdrop-blur-xl py-3 border-b border-black/5 dark:border-white/10 shadow-lg shadow-purple-500/5"
//                         : "bg-transparent border-transparent"
//                 )}
//             >
//                 <div className="max-w-7xl mx-auto flex items-center justify-between">
//                     <Link 
//                         href="/" 
//                         className="text-sm sm:text-base md:text-2xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-purple-400 dark:to-blue-400 group truncate max-w-[60%] sm:max-w-none"
//                     >
//                         SHARMIN AKTER REKA<span className="text-purple-600">.</span>
//                     </Link>

//                     {/* Desktop Nav */}
//                     <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
//                         {navLinks.map((link) => (
//                             <Link
//                                 key={link.name}
//                                 href={link.href}
//                                 className="relative text-[11px] xl:text-[12px] font-black uppercase tracking-[0.2em] text-foreground/70 hover:text-purple-600 dark:hover:text-purple-400 transition-colors py-1 group"
//                             >
//                                 {link.name}
//                                 <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-purple-600 dark:bg-purple-400 transition-all duration-300 group-hover:w-full" />
//                             </Link>
//                         ))}
//                         <div className="h-4 w-px bg-black/10 dark:bg-white/10" />
//                         <ThemeToggle />
//                     </div>

//                     {/* Mobile Toggle */}
//                     <div className="lg:hidden flex items-center gap-2 sm:gap-3">
//                         <ThemeToggle />
//                         <motion.button
//                             whileTap={{ scale: 0.9 }}
//                             onClick={() => setMobileMenuOpen(true)}
//                             className="p-2.5 sm:p-3 rounded-2xl bg-secondary/70 dark:bg-white/5 border border-black/5 dark:border-white/5 text-foreground shadow-sm"
//                             aria-label="Open Navigation Menu"
//                         >
//                             <Menu size={20} />
//                         </motion.button>
//                     </div>
//                 </div>
//             </motion.nav>

//             {/* Mobile Menu Overlay & Drawer */}
//             <AnimatePresence>
//                 {mobileMenuOpen && (
//                     <>
//                         <motion.div
//                             key="overlay"
//                             initial={{ opacity: 0 }}
//                             animate={{ opacity: 1 }}
//                             exit={{ opacity: 0 }}
//                             transition={{ duration: 0.3 }}
//                             className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-md"
//                             onClick={() => setMobileMenuOpen(false)}
//                         />

//                         <motion.div
//                             key="drawer"
//                             initial={{ x: "100%" }}
//                             animate={{ x: "0%" }}
//                             exit={{ x: "100%" }}
//                             transition={{ type: "spring", damping: 28, stiffness: 220 }}
//                             className="fixed top-0 right-0 bottom-0 w-[85%] sm:w-[80%] max-w-sm z-[70] bg-white dark:bg-[#020617] shadow-2xl border-l border-black/5 dark:border-white/10 overflow-y-auto h-full"
//                         >
//                             <div className="p-6 sm:p-10 flex flex-col h-full">
//                                 <div className="flex items-center justify-between mb-10 sm:mb-12">
//                                     <Link 
//                                         href="/" 
//                                         onClick={() => setMobileMenuOpen(false)}
//                                         className="text-base sm:text-xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-purple-400 dark:to-blue-400 truncate max-w-[70%]"
//                                     >
//                                         SHARMIN AKTER REKA<span className="text-purple-600">.</span>
//                                     </Link>
//                                     <motion.button
//                                         whileTap={{ scale: 0.9 }}
//                                         onClick={() => setMobileMenuOpen(false)}
//                                         className="p-2.5 sm:p-3 rounded-2xl bg-secondary dark:bg-white/5 flex-shrink-0"
//                                         aria-label="Close Navigation Menu"
//                                     >
//                                         <X size={20} />
//                                     </motion.button>
//                                 </div>

//                                 <div className="flex flex-col space-y-5 sm:space-y-6">
//                                     {navLinks.map((link, idx) => (
//                                         <motion.div
//                                             key={link.name}
//                                             initial={{ opacity: 0, x: 30 }}
//                                             animate={{ opacity: 1, x: 0 }}
//                                             transition={{ delay: idx * 0.05 + 0.1, ease: "easeOut" }}
//                                         >
//                                             <Link
//                                                 href={link.href}
//                                                 onClick={() => setMobileMenuOpen(false)}
//                                                 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter text-foreground/80 hover:text-purple-600 dark:hover:text-purple-400 flex items-center justify-between group py-1"
//                                             >
//                                                 {link.name}
//                                                 <ArrowRight size={22} className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-purple-600 flex-shrink-0" />
//                                             </Link>
//                                         </motion.div>
//                                     ))}
//                                 </div>

//                                 <div className="mt-auto pt-8 sm:pt-10 border-t border-black/5 dark:border-white/5">
//                                     <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-4">Social Connections</p>
//                                     <div className="flex gap-3 sm:gap-4">
//                                         {[
//                                             { icon: Github, href: "https://github.com/Rika4698", label: "GitHub" },
//                                             { icon: Linkedin, href: "https://www.linkedin.com/in/sharmin-rika/", label: "LinkedIn" },
//                                             { icon: Mail, href: "mailto:rekasharmin46@gmail.com", label: "Email" }
//                                         ].map((soc, i) => (
//                                             <motion.a 
//                                                 key={i}
//                                                 whileHover={{ scale: 1.1, y: -2 }}
//                                                 whileTap={{ scale: 0.95 }}
//                                                 href={soc.href} 
//                                                 target="_blank" 
//                                                 rel="noopener noreferrer" 
//                                                 aria-label={soc.label}
//                                                 className="p-3 rounded-xl bg-purple-600/10 dark:bg-white/5 border border-black/5 dark:border-white/5 text-purple-600 dark:text-purple-400 hover:bg-purple-600 hover:text-white dark:hover:bg-purple-500 transition-colors shadow-sm"
//                                             >
//                                                 <soc.icon size={18} />
//                                             </motion.a>
//                                         ))}
//                                     </div>
//                                 </div>
//                             </div>
//                         </motion.div>
//                     </>
//                 )}
//             </AnimatePresence>
//         </>
//     );
// }




"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";
import {
    Menu,
    X,
    ArrowRight,
    Github,
    Linkedin,
    Mail,
    Download,
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import {
    motion,
    AnimatePresence,
    useScroll,
    useSpring,
    useReducedMotion,
} from "framer-motion";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

const navLinks = [
    { name: "Home", href: "/", id: "/" },
    { name: "About", href: "#about", id: "about" },
    { name: "Skills", href: "#skills", id: "skills" },
    { name: "Experience", href: "#experience", id: "experience" },
    { name: "Education", href: "#education", id: "education" },
    { name: "Projects", href: "#projects", id: "projects" },
    // { name: "Hire-Me", href: "#hire-me", id: "hire-me" },
    { name: "Reviews", href: "#reviews", id: "reviews" },
    { name: "Contact", href: "#contact", id: "contact" },
];

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState<string>("/");

    const shouldReduceMotion = useReducedMotion();
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 180,
        damping: 26,
        restDelta: 0.001,
    });

    useEffect(() => {
        const handleScroll = () => {
            const y = window.scrollY;
            setIsScrolled(y > 24);

            if (y < 140) {
                setActiveSection("/");
                return;
            }

            const sectionIds = [
                "about",
                "skills",
                "experience",
                "education",
                "projects",
                // "hire-me",
                "reviews",
                "contact",
            ];
            let current = "/";
            for (const id of sectionIds) {
                const el = document.getElementById(id);
                if (el) {
                    const rect = el.getBoundingClientRect();
                    if (rect.top <= 180) {
                        current = id;
                    }
                }
            }
            setActiveSection(current);
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
                <motion.nav
                    initial={{ y: -40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className={cn(
                        "pointer-events-auto relative max-w-7xl mx-auto transition-all duration-300 rounded-full px-4 sm:px-6 lg:px-7",
                        isScrolled
                            ? "py-2.5 bg-white/80 dark:bg-[#060b18]/85 backdrop-blur-2xl border border-black/10 dark:border-white/15 ring-1 ring-inset ring-white/60 dark:ring-white/10 shadow-[0_18px_45px_-15px_rgba(37,99,235,0.28)] dark:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.85)]"
                            : "py-3 bg-transparent border border-transparent"
                    )}
                >
                    <div className="flex items-center justify-between gap-3">
                        {/* Brand Mark */}
                        <Link
                            href="/"
                            onClick={() => setActiveSection("/")}
                            className="text-sm sm:text-base xl:text-xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-sky-300 truncate max-w-[62%] sm:max-w-none flex-shrink-0"
                        >
                            SHARMIN AKTER REKA
                            <span className="text-blue-600 dark:text-sky-400">.</span>
                        </Link>

                        {/* Desktop Nav Links */}
                        <div className="hidden lg:flex items-center gap-1 xl:gap-2 [perspective:800px]">
                            {navLinks.map((link) => {
                                const isActive = activeSection === link.id;
                                return (
                                    <motion.div
                                        key={link.name}
                                        whileHover={
                                            shouldReduceMotion
                                                ? undefined
                                                : { y: -2, rotateX: -12 }
                                        }
                                        transition={{ type: "spring", stiffness: 320, damping: 22 }}
                                    >
                                        <Link
                                            href={link.href}
                                            onClick={() => setActiveSection(link.id)}
                                            className={cn(
                                                "relative px-2.5 xl:px-3 py-1.5 rounded-full whitespace-nowrap text-[10px] xl:text-[11px] font-black uppercase tracking-[0.14em] transition-colors",
                                                isActive
                                                    ? "text-blue-600 dark:text-sky-300"
                                                    : "text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-sky-400"
                                            )}
                                        >
                                            {isActive && (
                                                <motion.span
                                                    layoutId="navbar-active-pill"
                                                    transition={{
                                                        type: "spring",
                                                        stiffness: 350,
                                                        damping: 30,
                                                    }}
                                                    className="absolute inset-0 rounded-full bg-blue-600/10 dark:bg-blue-500/20 border border-blue-500/25 -z-10"
                                                />
                                            )}
                                            {link.name}
                                        </Link>
                                    </motion.div>
                                );
                            })}
                        </div>

                        {/* Desktop Right Actions: Resume Pill + ThemeToggle */}
                        <div className="hidden lg:flex items-center gap-2.5 flex-shrink-0">
                            <motion.a
                                whileHover={{ scale: 1.05, y: -1 }}
                                whileTap={{ scale: 0.95 }}
                                href="/Full Stack Developer Resume.pdf"
                                download
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-[10px] font-black uppercase tracking-widest shadow-[0_8px_20px_-6px_rgba(37,99,235,0.55)] hover:opacity-95 transition-opacity whitespace-nowrap"
                            >
                                <Download size={12} />
                                Resume
                            </motion.a>
                            <ThemeToggle />
                        </div>

                        {/* Mobile Controls */}
                        <div className="lg:hidden flex items-center gap-2">
                            <ThemeToggle />
                            <motion.button
                                whileTap={{ scale: 0.9 }}
                                onClick={() => setMobileMenuOpen(true)}
                                className="p-2.5 rounded-full bg-white/80 dark:bg-white/10 border border-black/10 dark:border-white/15 text-slate-900 dark:text-white shadow-sm backdrop-blur-md"
                                aria-label="Open Navigation Menu"
                            >
                                <Menu size={19} />
                            </motion.button>
                        </div>
                    </div>

                    {/* 3D Scroll Progress Bar along Bottom Rim when Scrolled */}
                    {isScrolled && (
                        <motion.div
                            aria-hidden="true"
                            style={{ scaleX }}
                            className="absolute bottom-0 left-6 right-6 h-[2px] origin-left rounded-full bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-400 opacity-85"
                        />
                    )}
                </motion.nav>
            </header>

            {/* Mobile Menu Overlay & 3D Slide-In Drawer */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <>
                        <motion.div
                            key="overlay"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-md"
                            onClick={() => setMobileMenuOpen(false)}
                        />

                        <motion.div
                            key="drawer"
                            initial={{ x: "100%" }}
                            animate={{ x: "0%" }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 28, stiffness: 230 }}
                            className="fixed top-0 right-0 bottom-0 w-[85%] sm:w-[80%] max-w-sm z-[70] bg-white/95 dark:bg-[#040814]/95 backdrop-blur-2xl shadow-2xl border-l border-black/10 dark:border-white/10 overflow-y-auto h-full"
                        >
                            <div className="p-6 sm:p-9 flex flex-col h-full">
                                <div className="flex items-center justify-between mb-8 pb-5 border-b border-black/5 dark:border-white/10">
                                    <Link
                                        href="/"
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="text-base sm:text-lg font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-sky-300 truncate max-w-[75%]"
                                    >
                                        SHARMIN AKTER REKA
                                        <span className="text-blue-600">.</span>
                                    </Link>
                                    <motion.button
                                        whileTap={{ scale: 0.9 }}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="p-2.5 rounded-full bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white flex-shrink-0"
                                        aria-label="Close Navigation Menu"
                                    >
                                        <X size={18} />
                                    </motion.button>
                                </div>

                                <div className="flex flex-col space-y-3">
                                    {navLinks.map((link, idx) => {
                                        const isActive = activeSection === link.id;
                                        return (
                                            <motion.div
                                                key={link.name}
                                                initial={{ opacity: 0, x: 24 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{
                                                    delay: idx * 0.04 + 0.08,
                                                    ease: "easeOut",
                                                }}
                                            >
                                                <Link
                                                    href={link.href}
                                                    onClick={() => {
                                                        setActiveSection(link.id);
                                                        setMobileMenuOpen(false);
                                                    }}
                                                    className={cn(
                                                        "text-xl sm:text-2xl font-black uppercase tracking-tight flex items-center justify-between group py-2 px-3 rounded-full transition-colors",
                                                        isActive
                                                            ? "text-blue-600 dark:text-sky-400 bg-blue-500/10"
                                                            : "text-slate-800 dark:text-slate-200 hover:text-blue-600 dark:hover:text-sky-400"
                                                    )}
                                                >
                                                    {link.name}
                                                    <ArrowRight
                                                        size={20}
                                                        className="opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-blue-600 dark:text-sky-400 flex-shrink-0"
                                                    />
                                                </Link>
                                            </motion.div>
                                        );
                                    })}
                                </div>

                                <div className="mt-8">
                                    <a
                                        href="/Full Stack Developer Resume.pdf"
                                        download
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-xs font-black uppercase tracking-widest shadow-lg shadow-blue-600/25"
                                    >
                                        <Download size={15} /> Download Resume
                                    </a>
                                </div>

                                <div className="mt-auto pt-8 border-t border-black/5 dark:border-white/10">
                                    <p className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.22em] mb-4">
                                        Social Connections
                                    </p>
                                    <div className="flex gap-3">
                                        {[
                                            {
                                                icon: Github,
                                                href: "https://github.com/Rika4698",
                                                label: "GitHub",
                                            },
                                            {
                                                icon: Linkedin,
                                                href: "https://www.linkedin.com/in/sharmin-rika/",
                                                label: "LinkedIn",
                                            },
                                            {
                                                icon: Mail,
                                                href: "mailto:rekasharmin46@gmail.com",
                                                label: "Email",
                                            },
                                        ].map((soc, i) => (
                                            <motion.a
                                                key={i}
                                                whileHover={{ scale: 1.1, y: -2 }}
                                                whileTap={{ scale: 0.95 }}
                                                href={soc.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={soc.label}
                                                className="p-3 rounded-full bg-blue-600/10 dark:bg-white/5 border border-black/10 dark:border-white/10 text-blue-600 dark:text-sky-400 hover:bg-blue-600 hover:text-white transition-colors shadow-sm"
                                            >
                                                <soc.icon size={18} />
                                            </motion.a>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
