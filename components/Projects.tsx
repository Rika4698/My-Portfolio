/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Github, Layers, ExternalLink, ArrowUpRight, Sparkles } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

import image1 from "../public/projects/eshop.png";
import image2 from "../public/projects/delivo.png";
import image3 from "../public/projects/surveyswift.png";

const projects = [
    {
        title: "EShop",
        subtitle: "Modern E-Commerce Platform",
        description: "A multi-vendor e-commerce platform built with real-time inventory, advanced filtering, and secure payments. Features role-based access control for Customers, Vendors, and Admins.",
        features: ["JWT Auth & RBAC", "Product Management with Image Uploads", "Payment Gateway Integration"],
        tech: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "PostgreSQL", "Prisma", "Vercel", "Redux Toolkit", "Nodemailer"],
        links: {
            live: "https://eshop-frontend-website.vercel.app/",
            client: "https://github.com/Rika4698/eShop-Frontend-Website",
            server: "https://github.com/Rika4698/eShop-Backend-Website"
        },
        image: image1
    },
    {
        title: "Delivo",
        subtitle: "Delivery Management System",
        description: "A role-based web application facilitating secure and efficient parcel delivery management. Includes tracking, status updates, and proper delivery workflows.",
        features: ["Role-based Access (Admin, Sender, Receiver)", "Real-time Parcel Tracking", "Status Update Workflow"],
        tech: ["React.js", "ShadCN UI", "Tailwind CSS", "TypeScript", "Node.js", "Express.js", "MongoDB", "Mongoose", "Redux Toolkit", "Render", "Vercel"],
        links: {
            live: "https://delivo-beryl.vercel.app/",
            client: "https://github.com/Rika4698/Parcel-Delivery-API-Frontend",
            server: "https://github.com/Rika4698/Parcel-Delivery-API-Backend"
        },
        image: image2
    },
    {
        title: "Survey Swift",
        subtitle: "Survey & Polling Application",
        description: "A comprehensive survey platform designed to streamline survey operations. Includes dashboard analytics, admin verification, and secure payments.",
        features: ["Admin Verification System", "Stripe Payment Integration", "TanStack Query Data Fetching"],
        tech: ["React.js", "TanStack Query", "Node.js", "Tailwind CSS", "Express.js", "Firebase"],
        links: {
            live: "https://polling-and-survey-client.web.app/",
            client: "https://github.com/Rika4698/polling-and-survey-application-client",
            server: "https://github.com/Rika4698/polling-and-surveys-application-server"
        },
        image: image3
    }
];

const techColors: { [key: string]: string } = {
    "React.js": "text-[#61DAFB] bg-[#61DAFB]/10 border-[#61DAFB]/20",
    "React": "text-[#61DAFB] bg-[#61DAFB]/10 border-[#61DAFB]/20",
    "Next.js": "text-black dark:text-white bg-black/5 dark:bg-white/5 border-black/10 dark:border-white/10",
    "TypeScript": "text-[#3178C6] bg-[#3178C6]/10 border-[#3178C6]/20",
    "Node.js": "text-[#339933] bg-[#339933]/10 border-[#339933]/20",
    "Express.js": "text-black dark:text-white bg-black/5 dark:bg-white/5 border-black/10 dark:border-white/10",
    "PostgreSQL": "text-[#4169E1] bg-[#4169E1]/10 border-[#4169E1]/20",
    "Prisma": "text-[#2D3748] dark:text-white bg-[#2D3748]/10 dark:bg-white/10 border-[#2D3748]/20 dark:border-white/20",
    "Vercel": "text-black dark:text-white bg-black/5 dark:bg-white/5 border-black/10 dark:border-white/10",
    "Redux Toolkit": "text-[#764ABC] bg-[#764ABC]/10 border-[#764ABC]/20",
    "Nodemailer": "text-[#22B8CF] bg-[#22B8CF]/10 border-[#22B8CF]/20",
    "MongoDB": "text-[#47A248] bg-[#47A248]/10 border-[#47A248]/20",
    "Mongoose": "text-[#880000] dark:text-[#E8D44D] bg-[#880000]/10 dark:bg-[#E8D44D]/10 border-[#880000]/20 dark:border-[#E8D44D]/20",
    "Render": "text-[#46E3B7] bg-[#46E3B7]/10 border-[#46E3B7]/20",
    "Tailwind CSS": "text-[#06B6D4] bg-[#06B6D4]/10 border-[#06B6D4]/20",
    "Firebase": "text-[#FFCA28] bg-[#FFCA28]/10 border-[#FFCA28]/20",
    "TanStack Query": "text-[#FF4154] bg-[#FF4154]/10 border-[#FF4154]/20",
};

export function Projects() {
    return (
        <section id="projects" className="py-24 sm:py-32 px-4 sm:px-6 relative overflow-hidden bg-background">
            {/* Ambient Background Lighting */}
            <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-purple-600/5 rounded-full blur-[140px] pointer-events-none -z-10" />

            <div className="max-w-7xl mx-auto z-10 relative">
                <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="text-center mb-16 sm:mb-24 space-y-4"
                >
                    <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-purple-500/20 bg-white/60 dark:bg-white/5 backdrop-blur-md shadow-lg shadow-purple-500/5 text-purple-600 dark:text-purple-400 text-[10px] font-black uppercase tracking-[0.3em]">
                        <Sparkles size={14} /> Masterpieces
                    </div>
                    <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter uppercase bg-clip-text text-transparent bg-gradient-to-b from-black to-black/20  dark:from-white dark:to-white/20">
                        Featured <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-purple-400 dark:to-blue-400">Projects.</span>
                    </h2>
                    <p className="text-muted-foreground font-semibold text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                        Explore a selection of my best work, demonstrating my ability to solve complex problems with elegant code.
                    </p>
                </motion.div>

                <div className="space-y-20 sm:space-y-32">
                    {projects.map((project, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                            className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 lg:gap-16 items-center`}
                        >
                            {/* Project Visual Container */}
                            <motion.div 
                                whileHover={{ scale: 1.02 }}
                                transition={{ duration: 0.4 }}
                                className="w-full lg:w-1/2 relative group"
                            >
                                <div className="relative rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden shadow-2xl border border-black/10 dark:border-white/10 bg-purple-500/5 backdrop-blur-sm">
                                    <div className="relative w-full aspect-[16/9.5]">
                                        <Image
                                            src={project.image}
                                            alt={project.title}
                                            fill
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                                            className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                                            priority={i === 0}
                                        />
                                        {/* Overlay action links on hover */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6 sm:pb-8 gap-2 sm:gap-4 p-4">
                                            <a 
                                                href={project.links.client} 
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="px-4 py-2 sm:py-2.5 rounded-full bg-white text-black font-extrabold uppercase tracking-wider text-[10px] sm:text-xs hover:bg-gray-100 transition-all flex items-center gap-1.5 shadow-lg"
                                            >
                                                <Github size={14} /> Client
                                            </a>
                                            <a 
                                                href={project.links.server}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="px-4 py-2 sm:py-2.5 rounded-full bg-white text-black font-extrabold uppercase tracking-wider text-[10px] sm:text-xs hover:bg-gray-100 transition-all flex items-center gap-1.5 shadow-lg"
                                            >
                                                <Github size={14} /> Server
                                            </a>
                                            <a 
                                                href={project.links.live}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="px-4 py-2 sm:py-2.5 rounded-full bg-purple-600 text-white font-extrabold uppercase tracking-wider text-[10px] sm:text-xs hover:bg-purple-500 transition-all flex items-center gap-1.5 shadow-lg shadow-purple-600/30"
                                            >
                                                <ExternalLink size={14} /> Live
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Project Details */}
                            <div className="w-full lg:w-1/2 space-y-5 sm:space-y-6">
                                <div className="space-y-2">
                                    <div className="flex items-center gap-3">
                                        <span className="text-4xl sm:text-6xl font-black text-purple-600/20 dark:text-purple-400/20">
                                            0{i + 1}
                                        </span>
                                        <h3 className="text-2xl sm:text-4xl font-black uppercase tracking-tight">
                                            {project.title}
                                        </h3>
                                    </div>
                                    <p className="text-sm sm:text-base font-extrabold text-purple-600 dark:text-purple-400 font-mono uppercase tracking-wide">
                                        {project.subtitle}
                                    </p>
                                </div>

                                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed font-semibold">
                                    {project.description}
                                </p>

                                <div className="space-y-2.5">
                                    <h4 className="text-xs font-black uppercase tracking-widest text-foreground/80">Key Features</h4>
                                    <ul className="grid grid-cols-1 gap-2">
                                        {project.features.map((feature, idx) => (
                                            <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-muted-foreground">
                                                <div className="w-1.5 h-1.5 rounded-full bg-purple-600 mt-1.5 flex-shrink-0 shadow-sm" />
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Tech Pills */}
                                <div className="flex flex-wrap gap-2 pt-2">
                                    {project.tech.map((tag, idx) => {
                                        const colorClass = techColors[tag] || "text-foreground/80 bg-black/5 dark:bg-white/5 border-black/5 dark:border-white/10";
                                        return (
                                            <motion.span 
                                                key={idx} 
                                                whileHover={{ scale: 1.05, y: -2 }}
                                                className={`px-3 py-1.5 rounded-xl border ${colorClass} text-[10px] sm:text-xs font-bold uppercase tracking-wider shadow-sm cursor-default`}
                                            >
                                                {tag}
                                            </motion.span>
                                        );
                                    })}
                                </div>

                                <div className="pt-2 flex items-center gap-4">
                                    <motion.a 
                                        whileHover={{ x: 4 }}
                                        href={project.links.live}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-sm sm:text-base font-black uppercase tracking-widest text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 transition-colors"
                                    >
                                        Live Experience
                                        <ArrowUpRight strokeWidth={2.5} size={18} />
                                    </motion.a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
