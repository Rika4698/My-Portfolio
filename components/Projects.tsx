// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import { Github, Layers, ExternalLink, ArrowUpRight, Sparkles } from "lucide-react";
// import Image from "next/image";
// import { motion } from "framer-motion";

// import image1 from "../public/projects/eshop.png";
// import image2 from "../public/projects/delivo.png";
// import image3 from "../public/projects/surveyswift.png";

// const projects = [
//     {
//         title: "EShop",
//         subtitle: "Modern E-Commerce Platform",
//         description: "A multi-vendor e-commerce platform built with real-time inventory, advanced filtering, and secure payments. Features role-based access control for Customers, Vendors, and Admins.",
//         features: ["JWT Auth & RBAC", "Product Management with Image Uploads", "Payment Gateway Integration"],
//         tech: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "PostgreSQL", "Prisma", "Vercel", "Redux Toolkit", "Nodemailer"],
//         links: {
//             live: "https://eshop-frontend-website.vercel.app/",
//             client: "https://github.com/Rika4698/eShop-Frontend-Website",
//             server: "https://github.com/Rika4698/eShop-Backend-Website"
//         },
//         image: image1
//     },
//     {
//         title: "Delivo",
//         subtitle: "Delivery Management System",
//         description: "A role-based web application facilitating secure and efficient parcel delivery management. Includes tracking, status updates, and proper delivery workflows.",
//         features: ["Role-based Access (Admin, Sender, Receiver)", "Real-time Parcel Tracking", "Status Update Workflow"],
//         tech: ["React.js", "ShadCN UI", "Tailwind CSS", "TypeScript", "Node.js", "Express.js", "MongoDB", "Mongoose", "Redux Toolkit", "Render", "Vercel"],
//         links: {
//             live: "https://delivo-beryl.vercel.app/",
//             client: "https://github.com/Rika4698/Parcel-Delivery-API-Frontend",
//             server: "https://github.com/Rika4698/Parcel-Delivery-API-Backend"
//         },
//         image: image2
//     },
//     {
//         title: "Survey Swift",
//         subtitle: "Survey & Polling Application",
//         description: "A comprehensive survey platform designed to streamline survey operations. Includes dashboard analytics, admin verification, and secure payments.",
//         features: ["Admin Verification System", "Stripe Payment Integration", "TanStack Query Data Fetching"],
//         tech: ["React.js", "TanStack Query", "Node.js", "Tailwind CSS", "Express.js", "Firebase"],
//         links: {
//             live: "https://polling-and-survey-client.web.app/",
//             client: "https://github.com/Rika4698/polling-and-survey-application-client",
//             server: "https://github.com/Rika4698/polling-and-surveys-application-server"
//         },
//         image: image3
//     }
// ];

// const techColors: { [key: string]: string } = {
//     "React.js": "text-[#61DAFB] bg-[#61DAFB]/10 border-[#61DAFB]/20",
//     "React": "text-[#61DAFB] bg-[#61DAFB]/10 border-[#61DAFB]/20",
//     "Next.js": "text-black dark:text-white bg-black/5 dark:bg-white/5 border-black/10 dark:border-white/10",
//     "TypeScript": "text-[#3178C6] bg-[#3178C6]/10 border-[#3178C6]/20",
//     "Node.js": "text-[#339933] bg-[#339933]/10 border-[#339933]/20",
//     "Express.js": "text-black dark:text-white bg-black/5 dark:bg-white/5 border-black/10 dark:border-white/10",
//     "PostgreSQL": "text-[#4169E1] bg-[#4169E1]/10 border-[#4169E1]/20",
//     "Prisma": "text-[#2D3748] dark:text-white bg-[#2D3748]/10 dark:bg-white/10 border-[#2D3748]/20 dark:border-white/20",
//     "Vercel": "text-black dark:text-white bg-black/5 dark:bg-white/5 border-black/10 dark:border-white/10",
//     "Redux Toolkit": "text-[#764ABC] bg-[#764ABC]/10 border-[#764ABC]/20",
//     "Nodemailer": "text-[#22B8CF] bg-[#22B8CF]/10 border-[#22B8CF]/20",
//     "MongoDB": "text-[#47A248] bg-[#47A248]/10 border-[#47A248]/20",
//     "Mongoose": "text-[#880000] dark:text-[#E8D44D] bg-[#880000]/10 dark:bg-[#E8D44D]/10 border-[#880000]/20 dark:border-[#E8D44D]/20",
//     "Render": "text-[#46E3B7] bg-[#46E3B7]/10 border-[#46E3B7]/20",
//     "Tailwind CSS": "text-[#06B6D4] bg-[#06B6D4]/10 border-[#06B6D4]/20",
//     "Firebase": "text-[#FFCA28] bg-[#FFCA28]/10 border-[#FFCA28]/20",
//     "TanStack Query": "text-[#FF4154] bg-[#FF4154]/10 border-[#FF4154]/20",
// };

// export function Projects() {
//     return (
//         <section id="projects" className="py-24 sm:py-32 px-4 sm:px-6 relative overflow-hidden bg-background">
//             {/* Ambient Background Lighting */}
//             <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-purple-600/5 rounded-full blur-[140px] pointer-events-none -z-10" />

//             <div className="max-w-7xl mx-auto z-10 relative">
//                 <motion.div 
//                     initial={{ opacity: 0, y: -20 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     viewport={{ once: true, amount: 0.3 }}
//                     transition={{ duration: 0.7, ease: "easeOut" }}
//                     className="text-center mb-16 sm:mb-24 space-y-4"
//                 >
//                     <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-purple-500/20 bg-white/60 dark:bg-white/5 backdrop-blur-md shadow-lg shadow-purple-500/5 text-purple-600 dark:text-purple-400 text-[10px] font-black uppercase tracking-[0.3em]">
//                         <Sparkles size={14} /> Masterpieces
//                     </div>
//                     <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter uppercase bg-clip-text text-transparent bg-gradient-to-b from-black to-black/20  dark:from-white dark:to-white/20">
//                         Featured <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-purple-400 dark:to-blue-400">Projects.</span>
//                     </h2>
//                     <p className="text-muted-foreground font-semibold text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
//                         Explore a selection of my best work, demonstrating my ability to solve complex problems with elegant code.
//                     </p>
//                 </motion.div>

//                 <div className="space-y-20 sm:space-y-32">
//                     {projects.map((project, i) => (
//                         <motion.div
//                             key={i}
//                             initial={{ opacity: 0, y: 50 }}
//                             whileInView={{ opacity: 1, y: 0 }}
//                             viewport={{ once: true, amount: 0.15 }}
//                             transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
//                             className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 lg:gap-16 items-center`}
//                         >
//                             {/* Project Visual Container */}
//                             <motion.div 
//                                 whileHover={{ scale: 1.02 }}
//                                 transition={{ duration: 0.4 }}
//                                 className="w-full lg:w-1/2 relative group"
//                             >
//                                 <div className="relative rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden shadow-2xl border border-black/10 dark:border-white/10 bg-purple-500/5 backdrop-blur-sm">
//                                     <div className="relative w-full aspect-[16/9.5]">
//                                         <Image
//                                             src={project.image}
//                                             alt={project.title}
//                                             fill
//                                             sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
//                                             className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
//                                             priority={i === 0}
//                                         />
//                                         {/* Overlay action links on hover */}
//                                         <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6 sm:pb-8 gap-2 sm:gap-4 p-4">
//                                             <a 
//                                                 href={project.links.client} 
//                                                 target="_blank"
//                                                 rel="noopener noreferrer"
//                                                 className="px-4 py-2 sm:py-2.5 rounded-full bg-white text-black font-extrabold uppercase tracking-wider text-[10px] sm:text-xs hover:bg-gray-100 transition-all flex items-center gap-1.5 shadow-lg"
//                                             >
//                                                 <Github size={14} /> Client
//                                             </a>
//                                             <a 
//                                                 href={project.links.server}
//                                                 target="_blank"
//                                                 rel="noopener noreferrer"
//                                                 className="px-4 py-2 sm:py-2.5 rounded-full bg-white text-black font-extrabold uppercase tracking-wider text-[10px] sm:text-xs hover:bg-gray-100 transition-all flex items-center gap-1.5 shadow-lg"
//                                             >
//                                                 <Github size={14} /> Server
//                                             </a>
//                                             <a 
//                                                 href={project.links.live}
//                                                 target="_blank"
//                                                 rel="noopener noreferrer"
//                                                 className="px-4 py-2 sm:py-2.5 rounded-full bg-purple-600 text-white font-extrabold uppercase tracking-wider text-[10px] sm:text-xs hover:bg-purple-500 transition-all flex items-center gap-1.5 shadow-lg shadow-purple-600/30"
//                                             >
//                                                 <ExternalLink size={14} /> Live
//                                             </a>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </motion.div>

//                             {/* Project Details */}
//                             <div className="w-full lg:w-1/2 space-y-5 sm:space-y-6">
//                                 <div className="space-y-2">
//                                     <div className="flex items-center gap-3">
//                                         <span className="text-4xl sm:text-6xl font-black text-purple-600/20 dark:text-purple-400/20">
//                                             0{i + 1}
//                                         </span>
//                                         <h3 className="text-2xl sm:text-4xl font-black uppercase tracking-tight">
//                                             {project.title}
//                                         </h3>
//                                     </div>
//                                     <p className="text-sm sm:text-base font-extrabold text-purple-600 dark:text-purple-400 font-mono uppercase tracking-wide">
//                                         {project.subtitle}
//                                     </p>
//                                 </div>

//                                 <p className="text-sm sm:text-base text-muted-foreground leading-relaxed font-semibold">
//                                     {project.description}
//                                 </p>

//                                 <div className="space-y-2.5">
//                                     <h4 className="text-xs font-black uppercase tracking-widest text-foreground/80">Key Features</h4>
//                                     <ul className="grid grid-cols-1 gap-2">
//                                         {project.features.map((feature, idx) => (
//                                             <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-muted-foreground">
//                                                 <div className="w-1.5 h-1.5 rounded-full bg-purple-600 mt-1.5 flex-shrink-0 shadow-sm" />
//                                                 <span>{feature}</span>
//                                             </li>
//                                         ))}
//                                     </ul>
//                                 </div>

//                                 {/* Tech Pills */}
//                                 <div className="flex flex-wrap gap-2 pt-2">
//                                     {project.tech.map((tag, idx) => {
//                                         const colorClass = techColors[tag] || "text-foreground/80 bg-black/5 dark:bg-white/5 border-black/5 dark:border-white/10";
//                                         return (
//                                             <motion.span 
//                                                 key={idx} 
//                                                 whileHover={{ scale: 1.05, y: -2 }}
//                                                 className={`px-3 py-1.5 rounded-xl border ${colorClass} text-[10px] sm:text-xs font-bold uppercase tracking-wider shadow-sm cursor-default`}
//                                             >
//                                                 {tag}
//                                             </motion.span>
//                                         );
//                                     })}
//                                 </div>

//                                 <div className="pt-2 flex items-center gap-4">
//                                     <motion.a 
//                                         whileHover={{ x: 4 }}
//                                         href={project.links.live}
//                                         target="_blank"
//                                         rel="noopener noreferrer"
//                                         className="inline-flex items-center gap-2 text-sm sm:text-base font-black uppercase tracking-widest text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 transition-colors"
//                                     >
//                                         Live Experience
//                                         <ArrowUpRight strokeWidth={2.5} size={18} />
//                                     </motion.a>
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
    Github,
    ExternalLink,
    ArrowUpRight,
    Sparkles,
    CheckCircle2,
    Server,
    Layers,
    Rocket,
} from "lucide-react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { GlowCard } from "./GlowCard";
import image1 from "../public/projects/eshop.png";
import image2 from "../public/projects/delivo.png";
import image3 from "../public/projects/surveyswift.png";

const projects = [
    {
        title: "EShop",
        subtitle: "Modern E-Commerce Platform",
        category: "Full-Stack",
        domain: "eshop-frontend-website.vercel.app",
        accentGradient: "from-blue-600 to-cyan-500",
        glowColor: "rgba(37, 99, 235, 0.28)",
        description:
            "A production multi-vendor marketplace engineered with real-time inventory, smart category filtering, and secure online checkout. Implements strict role-based workflows for Customers, Vendors, and Admins.",
        features: [
            "JWT Authentication & 3-Tier RBAC (Customer, Vendor, Admin)",
            "Product Management Dashboard with Cloud Image Uploads",
            "Secure Payment Gateway & Automated Nodemailer Receipts",
        ],
        tech: [
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "Node.js",
            "Express.js",
            "PostgreSQL",
            "Prisma",
            "Vercel",
            "Redux Toolkit",
            "Nodemailer",
        ],
        links: {
            live: "https://eshop-frontend-website.vercel.app/",
            client: "https://github.com/Rika4698/eShop-Frontend-Website",
            server: "https://github.com/Rika4698/eShop-Backend-Website",
        },
        image: image1,
    },
    {
        title: "Delivo",
        subtitle: "Delivery Management System",
        category: "Full-Stack",
        domain: "delivo-beryl.vercel.app",
        accentGradient: "from-sky-500 to-blue-700",
        glowColor: "rgba(14, 165, 233, 0.28)",
        description:
            "A role-based logistics platform built for fast, traceable parcel delivery. Connects senders, receivers, and operations admins with transparent status lifecycles and instant booking controls.",
        features: [
            "Role-Based Access Control (Admin, Sender, Receiver)",
            "Real-Time Parcel Tracking & Delivery History Timeline",
            "Structured Status Update Workflow & Validation APIs",
        ],
        tech: [
            "React.js",
            "ShadCN UI",
            "Tailwind CSS",
            "TypeScript",
            "Node.js",
            "Express.js",
            "MongoDB",
            "Mongoose",
            "Redux Toolkit",
            "Render",
            "Vercel",
        ],
        links: {
            live: "https://delivo-beryl.vercel.app/",
            client: "https://github.com/Rika4698/Parcel-Delivery-API-Frontend",
            server: "https://github.com/Rika4698/Parcel-Delivery-API-Backend",
        },
        image: image2,
    },
    {
        title: "Survey Swift",
        subtitle: "Survey & Polling Application",
        category: "Full-Stack",
        domain: "polling-and-survey-client.web.app",
        accentGradient: "from-cyan-500 to-blue-600",
        glowColor: "rgba(6, 182, 212, 0.28)",
        description:
            "A streamlined polling and survey platform supporting creator workflows, admin verification, paid Pro memberships, and responsive analytics dashboards for fast data collection.",
        features: [
            "Admin Verification & Moderation Control Panel",
            "Stripe Payment Integration for Pro Membership",
            "Optimized Caching & Fetching with TanStack Query",
        ],
        tech: ["React.js", "TanStack Query", "Node.js", "Tailwind CSS", "Express.js", "Firebase", "MongoDB"],
        links: {
            live: "https://polling-and-survey-client.web.app/",
            client: "https://github.com/Rika4698/polling-and-survey-application-client",
            server: "https://github.com/Rika4698/polling-and-surveys-application-server",
        },
        image: image3,
    },
];

const techChip =
    "text-sky-700 dark:text-sky-300 bg-blue-500/10 dark:bg-sky-400/10 border-blue-500/20 dark:border-sky-400/20";

const stats = [
    { value: "3", label: "Full-Stack Projects" },
    { value: "3", label: "Deployed Live" },
    { value: "6", label: "GitHub Repositories" },
];

export function Projects() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section id="projects" className="relative overflow-hidden px-4 py-24 sm:px-6 sm:py-32">
            <div aria-hidden="true" className="space-grid pointer-events-none absolute inset-0 -z-10" />
            <div className="pointer-events-none absolute left-0 top-1/4 -z-10 h-96 w-96 rounded-full bg-blue-600/10 blur-[150px] dark:bg-blue-500/15" />
            <div className="pointer-events-none absolute bottom-1/4 right-0 -z-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-[150px]" />

            <div className="relative z-10 mx-auto max-w-7xl">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="mb-12 space-y-4 text-center sm:mb-16"
                >
                    <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-white/80 px-5 py-2 text-[10px] font-black uppercase tracking-[0.28em] text-blue-600 shadow-lg shadow-blue-500/5 backdrop-blur-md dark:bg-white/5 dark:text-sky-400">
                        <Sparkles size={14} /> Selected Work
                    </div>
                    <h2 className="bg-gradient-to-b from-slate-900 to-slate-900/35 bg-clip-text text-4xl font-black uppercase tracking-tighter text-transparent dark:from-white dark:to-white/25 sm:text-6xl md:text-7xl">
                        Featured{" "}
                        <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent dark:from-blue-400 dark:to-cyan-300">
                            Projects.
                        </span>
                    </h2>
                    <p className="mx-auto max-w-2xl text-base font-semibold leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
                        Production-style full-stack applications with authentication, role-based access,
                        payments, and deployed live: open any demo to try it.
                    </p>
                </motion.div>

                {/* Proof strip */}
                {/* <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.6 }}
                    className="mx-auto mb-16 grid max-w-3xl grid-cols-3 divide-x divide-black/10 rounded-2xl border border-black/10 bg-white/60 py-5 backdrop-blur-md dark:divide-white/10 dark:border-white/10 dark:bg-white/[0.03] sm:mb-24"
                >
                    {stats.map((s) => (
                        <div key={s.label} className="px-2 text-center sm:px-4">
                            <p className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-2xl font-black text-transparent dark:from-blue-400 dark:to-cyan-300 sm:text-4xl">
                                {s.value}
                            </p>
                            <p className="mt-1 text-[9px] font-black uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400 sm:text-[11px]">
                                {s.label}
                            </p>
                        </div>
                    ))}
                </motion.div> */}

                {/* Projects */}
                <div className="space-y-20 sm:space-y-28 lg:space-y-32">
                    {projects.map((project, i) => {
                        const reversed = i % 2 === 1;
                        return (
                            <motion.article
                                key={project.title}
                                initial={{ opacity: 0, y: 48 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
                            >
                                {/* Showcase (3D browser mockup) */}
                                <div className={`lg:col-span-7 ${reversed ? "lg:order-2" : ""}`}>
                                    <div className="relative">
                                        <div
                                            aria-hidden="true"
                                            className={`absolute -inset-3 rounded-[2rem] bg-gradient-to-br ${project.accentGradient} opacity-25 blur-3xl`}
                                        />
                                        <GlowCard
                                            glowColor={project.glowColor}
                                            className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_30px_70px_-25px_rgba(37,99,235,0.45)] dark:border-white/15 dark:bg-[#070d1c]"
                                        >
                                            {/* Browser chrome */}
                                            <div className="flex items-center gap-3 border-b border-black/5 bg-slate-100/90 px-4 py-3 dark:border-white/10 dark:bg-[#0b1327]">
                                                <div className="flex gap-1.5" aria-hidden="true">
                                                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
                                                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                                                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
                                                </div>
                                                <div className="mx-auto min-w-0 max-w-xs flex-1 truncate rounded-full border border-black/5 bg-white/85 px-3 py-1 text-center font-mono text-[10px] text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400 sm:text-[11px]">
                                                    {project.domain}
                                                </div>
                                                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[9px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                                                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                                                    Live
                                                </span>
                                            </div>

                                            {/* Screenshot */}
                                            <a
                                                href={project.links.live}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`Open ${project.title} live demo`}
                                                className="group relative block aspect-[16/9.5] overflow-hidden bg-slate-900"
                                            >
                                                <Image
                                                    src={project.image}
                                                    alt={`${project.title} screenshot`}
                                                    fill
                                                    placeholder="blur"
                                                    sizes="(max-width: 1024px) 100vw, 58vw"
                                                    priority={i === 0}
                                                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                                                />
                                                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-[#020617]/80 via-[#020617]/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                                                    <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-5 py-2.5 text-[11px] font-black uppercase tracking-widest text-slate-900 shadow-xl">
                                                        View Live <ArrowUpRight size={14} />
                                                    </span>
                                                </div>
                                                <span
                                                    className={`absolute left-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r ${project.accentGradient} px-3.5 py-1 text-[10px] font-black uppercase tracking-wider text-white shadow-lg sm:left-4 sm:top-4`}
                                                >
                                                    0{i + 1} • {project.category}
                                                </span>
                                            </a>
                                        </GlowCard>
                                    </div>
                                </div>

                                {/* Details */}
                                <div className={`space-y-6 lg:col-span-5 ${reversed ? "lg:order-1" : ""}`}>
                                    <div className="space-y-2">
                                        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-600 dark:text-sky-400">
                                            Project 0{i + 1}
                                        </p>
                                        <h3 className="text-3xl font-black uppercase tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                                            {project.title}
                                        </h3>
                                        <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
                                            {project.subtitle}
                                        </p>
                                    </div>

                                    <p className="text-sm font-medium leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                                        {project.description}
                                    </p>

                                    <ul className="space-y-2.5">
                                        {project.features.map((f) => (
                                            <li
                                                key={f}
                                                className="flex items-start gap-2.5 text-sm font-bold text-slate-700 dark:text-slate-200"
                                            >
                                                <CheckCircle2
                                                    size={17}
                                                    className="mt-0.5 flex-shrink-0 text-blue-500 dark:text-sky-400"
                                                />
                                                {f}
                                            </li>
                                        ))}
                                    </ul>

                                    <div>
                                        <p className="mb-2.5 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">
                                            <Layers size={13} /> Tech Stack
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {project.tech.map((t) => (
                                                <span
                                                    key={t}
                                                    className={`rounded-full border px-3 py-1 text-[11px] font-bold ${techChip}`}
                                                >
                                                    {t}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-3 pt-1">
                                        <motion.a
                                            whileHover={shouldReduceMotion ? undefined : { scale: 1.04, y: -2 }}
                                            whileTap={{ scale: 0.96 }}
                                            href={project.links.live}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={`inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${project.accentGradient} px-6 py-3.5 text-[11px] font-black uppercase tracking-widest text-white shadow-[0_14px_30px_-8px_rgba(37,99,235,0.55)]`}
                                        >
                                            <ExternalLink size={14} /> Live Demo
                                        </motion.a>
                                        <motion.a
                                            whileHover={shouldReduceMotion ? undefined : { scale: 1.04, y: -2 }}
                                            whileTap={{ scale: 0.96 }}
                                            href={project.links.client}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 px-5 py-3.5 text-[11px] font-black uppercase tracking-widest text-slate-900 backdrop-blur-md transition-colors hover:border-blue-500/50 hover:text-blue-600 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:text-sky-400"
                                        >
                                            <Github size={14} /> Client
                                        </motion.a>
                                        <motion.a
                                            whileHover={shouldReduceMotion ? undefined : { scale: 1.04, y: -2 }}
                                            whileTap={{ scale: 0.96 }}
                                            href={project.links.server}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 px-5 py-3.5 text-[11px] font-black uppercase tracking-widest text-slate-900 backdrop-blur-md transition-colors hover:border-blue-500/50 hover:text-blue-600 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:text-sky-400"
                                        >
                                            <Server size={14} /> Server
                                        </motion.a>
                                    </div>
                                </div>
                            </motion.article>
                        );
                    })}
                </div>

                {/* Closing CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.7 }}
                    className="mt-20 flex flex-col items-center gap-5 text-center sm:mt-28"
                >
                    <p className="max-w-xl text-base font-semibold text-slate-600 dark:text-slate-300 sm:text-lg">
                        Want to see the code? Client and server repositories for every project are linked above.
                    </p>
                    <div className="flex flex-wrap justify-center gap-3.5">
                        <a
                            href="https://github.com/Rika4698"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-7 py-4 text-[11px] font-black uppercase tracking-widest text-white shadow-[0_14px_30px_-8px_rgba(37,99,235,0.55)] transition-transform hover:-translate-y-0.5"
                        >
                            <Github size={16} /> Browse GitHub
                        </a>
                        <a
                            href="#contact"
                            className="inline-flex items-center gap-2.5 rounded-full border border-black/10 bg-white/80 px-7 py-4 text-[11px] font-black uppercase tracking-widest text-slate-900 backdrop-blur-md transition-colors hover:border-blue-500/50 hover:text-blue-600 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:text-sky-400"
                        >
                            <Rocket size={15} /> Start a Conversation
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
