// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import { useState } from "react";
// import { GraduationCap, Award, Calendar, MapPin, ExternalLink, LucideIcon, X, Sparkles } from "lucide-react";
// import Image from "next/image";
// import { motion, AnimatePresence } from "framer-motion";

// interface EducationItem {
//     degree: string;
//     institution: string;
//     location: string;
//     period: string;
//     status: string;
//     icon: LucideIcon;
//     color: string;
//     bg: string;
//     result?: string;
//     certificateUrl?: string;
// }

// const educationData: { category: string; items: EducationItem[] }[] = [
//     {
//         category: "Academic",
//         items: [
//             {
//                 degree: "B.Sc. in Computer Science & Engineering",
//                 institution: "Institute Of Science Trade & Technology (ISTT)",
//                 location: "Mirpur-13, Dhaka",
//                 period: "2019 – 2025",
//                 result: "CGPA: ",
//                 status: "Result Published: Jan 2025",
//                 icon: GraduationCap,
//                 color: "text-purple-600 dark:text-purple-400",
//                 bg: "bg-purple-500/10 dark:bg-purple-500/5",
//             }
//         ]
//     },
//     {
//         category: "Professional Courses",
//         items: [
//             {
//                 degree: "Complete Web Development Course",
//                 institution: "Programming Hero",
//                 location: "Online",
//                 period: "2023",
//                 status: "Certified",
//                 certificateUrl: "https://i.ibb.co.com/nqg35Y15/PH-certificate.jpg",
//                 icon: Award,
//                 color: "text-emerald-600 dark:text-emerald-400",
//                 bg: "bg-emerald-500/10 dark:bg-emerald-500/5",
//             },
//             {
//                 degree: "Next Level Web Development Course",
//                 institution: "Programming Hero",
//                 location: "Online",
//                 period: "2025",
//                 status: "Certified",
//                 certificateUrl: "https://i.ibb.co.com/mFY56n4p/PH2-certificate.png",
//                 icon: Award,
//                 color: "text-blue-600 dark:text-blue-400",
//                 bg: "bg-blue-500/10 dark:bg-blue-500/5",
//             }
//         ]
//     }
// ];

// export function Education() {
//     const [selectedCertificate, setSelectedCertificate] = useState<string | null>(null);

//     return (
//         <>
//             <section id="education" className="py-24 sm:py-32 px-4 sm:px-6 relative overflow-hidden bg-secondary/20 dark:bg-[#020617]/50">
//                 {/* Background ambient lighting */}
//                 <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/10 dark:bg-purple-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />

//                 <div className="max-w-5xl mx-auto z-10 relative">
//                     <motion.div 
//                         initial={{ opacity: 0, y: -20 }}
//                         whileInView={{ opacity: 1, y: 0 }}
//                         viewport={{ once: true, amount: 0.3 }}
//                         transition={{ duration: 0.7, ease: "easeOut" }}
//                         className="text-center mb-16 sm:mb-24 space-y-4"
//                     >
//                         <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-purple-500/20 bg-white/60 dark:bg-white/5 backdrop-blur-md shadow-lg shadow-purple-500/5 text-purple-600 dark:text-purple-400 text-[10px] font-black uppercase tracking-[0.3em]">
//                             <Sparkles size={14} /> Knowledge & Qualifications
//                         </div>
//                         <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter uppercase bg-clip-text text-transparent bg-gradient-to-b from-black to-black/20  dark:from-white dark:to-white/20">
//                             Education & <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-purple-400 dark:to-blue-400">Courses.</span>
//                         </h2>
//                     </motion.div>

//                     <div className="grid gap-12 sm:gap-16">
//                         {educationData.map((section, sectionIdx) => (
//                             <div key={sectionIdx} className="space-y-6">
//                                 <h3 className="text-lg sm:text-xl font-black uppercase tracking-widest text-muted-foreground pl-4 border-l-4 border-purple-600">
//                                     {section.category}
//                                 </h3>

//                                 <div className="grid gap-6">
//                                     {section.items.map((item, idx) => (
//                                         <motion.div
//                                             key={idx}
//                                             initial={{ opacity: 0, y: 30 }}
//                                             whileInView={{ opacity: 1, y: 0 }}
//                                             viewport={{ once: true, amount: 0.2 }}
//                                             transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
//                                             whileHover={{ y: -4 }}
//                                             className={`group relative p-6 sm:p-8 rounded-[2rem] bg-white/80 dark:bg-[#0a0f1d]/80 backdrop-blur-xl border border-black/5 dark:border-white/10 hover:border-purple-500/40 transition-colors shadow-xl shadow-purple-500/5 ${
//                                                 item.certificateUrl ? 'cursor-pointer' : ''
//                                             }`}
//                                             onClick={() => item.certificateUrl && setSelectedCertificate(item.certificateUrl)}
//                                         >
//                                             <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start">
//                                                 <div className={`w-14 sm:w-16 h-14 sm:h-16 rounded-2xl ${item.bg} flex items-center justify-center ${item.color} flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
//                                                     <item.icon size={28} />
//                                                 </div>

//                                                 <div className="flex-grow space-y-3 w-full">
//                                                     <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
//                                                         <h4 className="text-xl sm:text-2xl font-black tracking-tight text-foreground group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors flex items-center gap-2">
//                                                             {item.degree}
//                                                             {item.certificateUrl && (
//                                                                 <ExternalLink className="w-4 h-4 text-purple-500 opacity-80 group-hover:opacity-100 transition-opacity" />
//                                                             )}
//                                                         </h4>
//                                                         <div className="flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/5 dark:bg-white/5 text-xs font-black uppercase tracking-wider text-muted-foreground w-fit">
//                                                             <Calendar size={13} />
//                                                             {item.period}
//                                                         </div>
//                                                     </div>

//                                                     <div className="space-y-2">
//                                                         <div className="text-base font-bold text-foreground/80">
//                                                             {item.institution}
//                                                         </div>
//                                                         <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-medium text-muted-foreground">
//                                                             <div className="flex items-center gap-1.5">
//                                                                 <MapPin size={14} className="text-purple-500" />
//                                                                 {item.location}
//                                                             </div>
//                                                             {item.status && (
//                                                                 <div className="flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-black uppercase tracking-wider">
//                                                                     {item.status}
//                                                                 </div>
//                                                             )}
//                                                         </div>
//                                                     </div>

//                                                     {item.certificateUrl && (
//                                                         <div className="text-xs font-bold text-purple-600 dark:text-purple-400 flex items-center gap-1 mt-2">
//                                                             Click to preview certificate →
//                                                         </div>
//                                                     )}
//                                                 </div>
//                                             </div>
//                                         </motion.div>
//                                     ))}
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </section>

//             {/* Certificate Preview Modal */}
//             <AnimatePresence>
//                 {selectedCertificate && (
//                     <motion.div 
//                         initial={{ opacity: 0 }}
//                         animate={{ opacity: 1 }}
//                         exit={{ opacity: 0 }}
//                         transition={{ duration: 0.3 }}
//                         className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
//                         onClick={() => setSelectedCertificate(null)}
//                     >
//                         <motion.div 
//                             initial={{ scale: 0.9, opacity: 0, y: 20 }}
//                             animate={{ scale: 1, opacity: 1, y: 0 }}
//                             exit={{ scale: 0.9, opacity: 0, y: 20 }}
//                             transition={{ type: "spring", damping: 25, stiffness: 300 }}
//                             className="relative max-w-3xl w-full bg-white dark:bg-[#090d16] rounded-3xl p-4 sm:p-6 shadow-2xl border border-black/10 dark:border-white/10"
//                             onClick={(e) => e.stopPropagation()}
//                         >
//                             <motion.button
//                                 whileTap={{ scale: 0.9 }}
//                                 onClick={() => setSelectedCertificate(null)}
//                                 className="absolute -top-3 -right-3 w-10 h-10 bg-purple-600 hover:bg-purple-700 text-white rounded-full flex items-center justify-center transition-colors shadow-lg z-10"
//                                 aria-label="Close certificate"
//                             >
//                                 <X size={20} />
//                             </motion.button>
//                             <div className="w-full h-[65vh] flex items-center justify-center bg-gray-100 dark:bg-slate-900 rounded-2xl overflow-hidden relative">
//                                 <Image
//                                     src={selectedCertificate}
//                                     width={800}
//                                     height={600}
//                                     alt="Certificate Preview"
//                                     className="max-w-full max-h-full object-contain p-2"
//                                 />
//                             </div>
//                         </motion.div>
//                     </motion.div>
//                 )}
//             </AnimatePresence>
//         </>
//     );
// }


"use client";

import { useEffect, useState } from "react";
import {
    GraduationCap,
    Award,
    Calendar,
    MapPin,
    ExternalLink,
    LucideIcon,
    X,
    Sparkles,
    Trophy,
    Code2,
    ShieldCheck,
    CheckCircle2,
    Layers,
} from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { GlowCard } from "./GlowCard";

type FilterTab = "all" | "academic" | "certifications" | "activities";

interface EducationItem {
    degree: string;
    institution: string;
    location: string;
    period: string;
    status: string;
    icon: LucideIcon;
    color: string;
    bg: string;
    borderGlow: string;
    gradient: string;
    certificateUrl?: string;
}

interface ActivityItem {
    id: string;
    acronym: string;
    title: string;
    eventType: string;
    year: string;
    description: string;
    highlights: string[];
    icon: LucideIcon;
    logoUrl?: string;
    accentText: string;
    accentBg: string;
    accentBorder: string;
    gradientFrom: string;
    gradientTo: string;
    certificateUrl?: string;
}

interface CertificateModalState {
    title: string;
    subtitle: string;
    badge: string;
    imageUrl?: string;
    activity?: ActivityItem;
}

const academicItems: EducationItem[] = [
    {
        degree: "B.Sc. in Computer Science & Engineering",
        institution: "National University | Institute Of Science Trade & Technology (ISTT)",
        location: "Mirpur-13, Dhaka",
        period: "2019 – 2025",
        status: "Result Published: Jan 2025",
        icon: GraduationCap,
        color: "text-sky-600 dark:text-sky-400",
        bg: "bg-sky-500/10 dark:bg-sky-500/15",
        borderGlow: "rgba(147, 51, 234, 0.22)",
        gradient: "from-sky-600 to-blue-600",
    },
];

const certificationItems: EducationItem[] = [
    {
        degree: "Complete Web Development Course",
        institution: "Programming Hero",
        location: "Online",
        period: "2023",
        status: "Certified",
        certificateUrl: "https://i.ibb.co.com/nqg35Y15/PH-certificate.jpg",
        icon: Award,
        color: "text-emerald-600 dark:text-emerald-400",
        bg: "bg-emerald-500/10 dark:bg-emerald-500/15",
        borderGlow: "rgba(16, 185, 129, 0.22)",
        gradient: "from-emerald-500 to-teal-600",
    },
    {
        degree: "Next Level Web Development Course",
        institution: "Programming Hero",
        location: "Online",
        period: "2025",
        status: "Certified",
        certificateUrl: "https://i.ibb.co.com/mFY56n4p/PH2-certificate.png",
        icon: Award,
        color: "text-blue-600 dark:text-blue-400",
        bg: "bg-blue-500/10 dark:bg-blue-500/15",
        borderGlow: "rgba(59, 130, 246, 0.22)",
        gradient: "from-blue-600 to-blue-600",
    },
];

const activitiesData: ActivityItem[] = [
    {
        id: "ngpc-2022",
        acronym: "NGPC",
        title: "National Girls' Programming Contest (NGPC) 2022",
        eventType: "Main Contest",
        year: "2022",
        description:
            "Participated in the Main Contest of the National Girls' Programming Contest (NGPC) 2022.",
        highlights: ["Competitive Programming", "Algorithmic Problem Solving", "National Level"],
        icon: Trophy,
        logoUrl: "/logos/ngpc-2022.jpg",
        accentText: "text-sky-600 dark:text-sky-400",
        accentBg: "bg-sky-500/10 dark:bg-sky-500/15",
        accentBorder: "border-sky-500/25",
        gradientFrom: "from-sky-600",
        gradientTo: "to-cyan-600",
        certificateUrl: "",
    },
    {
        id: "icpc-2023",
        acronym: "ICPC",
        title: "International Collegiate Programming Contest (ICPC) 2023",
        eventType: "Main Contest",
        year: "2023",
        description:
            "Participated in the Main Contest of the International Collegiate Programming Contest (ICPC) 2023.",
        highlights: ["Collegiate Contest", "Team Collaboration", "Data Structures & Algorithms"],
        icon: Code2,
        logoUrl: "/logos/icpc-2023.jpg",
        accentText: "text-blue-600 dark:text-blue-400",
        accentBg: "bg-blue-500/10 dark:bg-blue-500/15",
        accentBorder: "border-blue-500/25",
        gradientFrom: "from-blue-600",
        gradientTo: "to-blue-600",
        certificateUrl: "",
    },
];

const tabs: { id: FilterTab; label: string; count: number }[] = [
    { id: "all", label: "All Credentials", count: 5 },
    { id: "academic", label: "Academic", count: academicItems.length },
    { id: "certifications", label: "Certifications", count: certificationItems.length },
    { id: "activities", label: "Extra Curricular", count: activitiesData.length },
];

export function Education() {
    const [activeTab, setActiveTab] = useState<FilterTab>("all");
    const [modalData, setModalData] = useState<CertificateModalState | null>(null);

    useEffect(() => {
        if (!modalData) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setModalData(null);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [modalData]);

    const showAcademic = activeTab === "all" || activeTab === "academic";
    const showCertifications = activeTab === "all" || activeTab === "certifications";
    const showActivities = activeTab === "all" || activeTab === "activities";

    return (
        <>
            <section
                id="education"
                className="py-24 sm:py-32 px-4 sm:px-6 relative overflow-hidden bg-secondary/20 dark:bg-[#020617]/50"
            >
                {/* 3D Depth Ambient Lighting & Grid */}
                <div className="absolute top-12 left-0 w-96 h-96 bg-sky-600/10 dark:bg-sky-500/10 rounded-full blur-[150px] pointer-events-none -z-10" />
                <div className="absolute bottom-12 right-0 w-96 h-96 bg-blue-600/10 dark:bg-blue-500/10 rounded-full blur-[150px] pointer-events-none -z-10" />
                <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[linear-gradient(to_right,rgba(124,58,237,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(124,58,237,0.03)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_40%,transparent_100%)] pointer-events-none -z-10"
                />

                <div className="max-w-6xl mx-auto z-10 relative">
                    {/* Section Header */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                        className="text-center mb-12 sm:mb-16 space-y-4"
                    >
                        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-sky-500/20 bg-white/70 dark:bg-white/5 backdrop-blur-md shadow-lg shadow-sky-500/5 text-sky-600 dark:text-sky-400 text-[10px] font-black uppercase tracking-[0.3em]">
                            <Sparkles size={14} /> Credentials & Achievements
                        </div>
                        <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter uppercase bg-clip-text text-transparent bg-gradient-to-b from-black to-black/20 dark:from-white dark:to-white/20">
                            Education &{" "}
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-600 to-blue-600 dark:from-sky-400 dark:to-blue-400">
                                Activities.
                            </span>
                        </h2>
                        <p className="text-muted-foreground font-semibold text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                            Computer Science foundation, industry-recognized web development certifications, and national/collegiate programming contests.
                        </p>
                    </motion.div>

                    {/* Recruiter Quick-Scan 3D Summary Bar */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.6 }}
                        className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 sm:mb-12"
                    >
                        {[
                            {
                                icon: GraduationCap,
                                label: "Computer Science Degree",
                                value: "B.Sc. in CSE (ISTT)",
                                color: "text-sky-600 dark:text-sky-400",
                                bg: "bg-sky-500/10",
                            },
                            {
                                icon: Award,
                                label: "Verified Certifications",
                                value: "Full-Stack Courses",
                                color: "text-emerald-600 dark:text-emerald-400",
                                bg: "bg-emerald-500/10",
                            },
                            {
                                icon: Trophy,
                                label: "Competitive Programming",
                                value: "NGPC 2022 & ICPC 2023",
                                color: "text-blue-600 dark:text-blue-400",
                                bg: "bg-blue-500/10",
                            },
                        ].map((stat, idx) => (
                            <GlowCard
                                key={idx}
                                className="rounded-2xl bg-white/75 dark:bg-[#0a0f1d]/80 backdrop-blur-xl border border-black/5 dark:border-white/10 ring-1 ring-inset ring-white/50 dark:ring-white/5 p-4 shadow-lg shadow-sky-500/5"
                            >
                                <div className="flex items-center gap-3.5">
                                    <div
                                        className={`w-11 h-11 rounded-xl ${stat.bg} flex items-center justify-center ${stat.color} flex-shrink-0 shadow-sm`}
                                    >
                                        <stat.icon size={20} />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground truncate">
                                            {stat.label}
                                        </p>
                                        <p className="text-sm sm:text-base font-black text-foreground truncate">
                                            {stat.value}
                                        </p>
                                    </div>
                                </div>
                            </GlowCard>
                        ))}
                    </motion.div>

                    {/* Interactive Filter Tabs */}
                    {/* <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12 sm:mb-16">
                        {tabs.map((tab) => {
                            const isActive = activeTab === tab.id;
                            return (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`relative px-4 sm:px-5 py-2.5 rounded-full text-[11px] sm:text-xs font-black uppercase tracking-widest transition-colors ${
                                        isActive
                                            ? "text-white"
                                            : "text-muted-foreground hover:text-foreground bg-white/60 dark:bg-white/5 border border-black/5 dark:border-white/10"
                                    }`}
                                >
                                    {isActive && (
                                        <motion.span
                                            layoutId="education-active-tab"
                                            transition={{ type: "spring", stiffness: 320, damping: 28 }}
                                            className="absolute inset-0 rounded-full bg-gradient-to-r from-sky-600 to-blue-600 shadow-lg shadow-sky-600/25 -z-0"
                                        />
                                    )}
                                    <span className="relative z-10 flex items-center gap-2">
                                        {tab.label}
                                        <span
                                            className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                                                isActive
                                                    ? "bg-white/20 text-white"
                                                    : "bg-black/5 dark:bg-white/10 text-muted-foreground"
                                            }`}
                                        >
                                            {tab.count}
                                        </span>
                                    </span>
                                </button>
                            );
                        })}
                    </div> */}

                    <div className="space-y-14 sm:space-y-16">
                        {/* 1. Academic Section */}
                        {showAcademic && (
                            <motion.div
                                initial={{ opacity: 0, y: 24 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                                className="space-y-6"
                            >
                                <div className="flex items-center justify-between gap-4">
                                    <h3 className="text-base sm:text-xl font-black uppercase tracking-widest text-foreground/80 pl-4 border-l-4 border-sky-600">
                                        Academic Degree
                                    </h3>
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-sky-600 dark:text-sky-400">
                                        01 • University
                                    </span>
                                </div>

                                {academicItems.map((item, idx) => (
                                    <GlowCard
                                        key={idx}
                                        glowColor={item.borderGlow}
                                        className="group rounded-[2rem] bg-white/85 dark:bg-[#0a0f1d]/85 backdrop-blur-xl border border-black/10 dark:border-white/10 ring-1 ring-inset ring-white/60 dark:ring-white/10 hover:border-sky-500/40 p-6 sm:p-9 shadow-[0_20px_50px_-15px_rgba(124,58,237,0.16)] dark:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.7)] transition-colors"
                                    >
                                        {/* Top gradient accent bar */}
                                        <div
                                            aria-hidden="true"
                                            className={`absolute top-0 left-8 right-8 h-1 rounded-b-full bg-gradient-to-r ${item.gradient} opacity-80`}
                                        />

                                        <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start">
                                            {/* 3D Floating Icon Pedestal */}
                                            <div className=" flex-shrink-0">
                                                <div
                                                    className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br ${item.gradient} p-[1px] shadow-xl shadow-sky-500/20 group-hover:scale-105 transition-transform duration-300`}
                                                >
                                                    <div className="w-full h-full rounded-[15px] bg-white dark:bg-[#0b1121] flex items-center justify-center">
                                                        <item.icon size={32} className={item.color} />
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex-grow space-y-4 w-full">
                                                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                                                    <div>
                                                        <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.25em] text-sky-600 dark:text-sky-400 mb-1.5">
                                                            <Layers size={12} /> Bachelor of Science
                                                        </span>
                                                        <h4 className="text-xl sm:text-3xl font-black tracking-tight text-foreground group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                                                            {item.degree}
                                                        </h4>
                                                    </div>

                                                    <div className="flex flex-wrap items-center gap-2">
                                                        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 text-xs font-black uppercase tracking-wider text-muted-foreground">
                                                            <Calendar size={13} className="text-sky-500" />
                                                            {item.period}
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="space-y-2.5">
                                                    <div className="text-base sm:text-lg font-extrabold text-foreground/85">
                                                        {item.institution}
                                                    </div>
                                                    <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-semibold text-muted-foreground">
                                                        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/70 dark:bg-white/5 border border-black/5 dark:border-white/10">
                                                            <MapPin size={14} className="text-sky-500" />
                                                            {item.location}
                                                        </div>
                                                        {item.status && (
                                                            <div className="flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-black uppercase tracking-wider">
                                                                <CheckCircle2 size={13} />
                                                                {item.status}
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </GlowCard>
                                ))}
                            </motion.div>
                        )}


                         {/* 2. Extra Curricular Activities Section (Integrated into Education) */}
                        {showActivities && (
                            <motion.div
                                id="activities"
                                initial={{ opacity: 0, y: 24 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                                className="space-y-6 scroll-mt-28"
                            >
                                <div className="flex items-center justify-between gap-4">
                                    <h3 className="text-base sm:text-xl font-black uppercase tracking-widest text-foreground/80 pl-4 border-l-4 border-blue-600">
                                        Extra Curricular Activities
                                    </h3>
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
                                        02 • Programming Contests
                                    </span>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                                    {activitiesData.map((activity) => (
                                        <GlowCard
                                            key={activity.id}
                                            glowColor="rgba(99, 102, 241, 0.2)"
                                            onClick={() =>
                                                setModalData({
                                                    title: activity.title,
                                                    subtitle: `${activity.acronym} ${activity.year} • Certificate`,
                                                    badge: activity.eventType,
                                                    imageUrl: activity.certificateUrl || undefined,
                                                    activity,
                                                })
                                            }
                                            className="group h-full flex flex-col justify-between p-6 sm:p-8 rounded-[2rem] bg-white/85 dark:bg-[#0a0f1d]/85 backdrop-blur-xl border border-black/10 dark:border-white/10 ring-1 ring-inset ring-white/60 dark:ring-white/10 hover:border-sky-500/40 transition-colors shadow-[0_20px_50px_-15px_rgba(99,102,241,0.16)] dark:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.7)] cursor-pointer"
                                        >
                                            <div className="space-y-5">
                                                {/* Top Row: 3D Icon Pedestal + Badges */}
                                                <div className="flex items-start justify-between gap-4">
                                                    <div className="">
                                                        <div
                                                            className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br ${activity.gradientFrom} ${activity.gradientTo} p-[2px] shadow-xl shadow-blue-500/20 group-hover:scale-110 transition-transform duration-300`}
                                                        >
                                                            <div className="w-full h-full rounded-[14px] bg-white flex items-center justify-center overflow-hidden p-1.5">
                                                                {activity.logoUrl ? (
                                                                    <Image
                                                                        src={activity.logoUrl}
                                                                        alt={`${activity.acronym} ${activity.year} logo`}
                                                                        width={76}
                                                                        height={76}
                                                                        className="w-full h-full object-contain"
                                                                    />
                                                                ) : (
                                                                    <activity.icon size={28} className={activity.accentText} />
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div className="flex flex-wrap items-center justify-end gap-2">
                                                        <span
                                                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full ${activity.accentBg} ${activity.accentText} border ${activity.accentBorder} text-[10px] sm:text-xs font-black uppercase tracking-wider`}
                                                        >
                                                            <ShieldCheck size={12} />
                                                            {activity.eventType}
                                                        </span>
                                                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/5 dark:bg-white/5 text-muted-foreground text-[10px] sm:text-xs font-black uppercase tracking-wider">
                                                            <Calendar size={12} />
                                                            {activity.year}
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* Title & Description */}
                                                <div className="space-y-2.5">
                                                    <div className="text-[11px] font-black uppercase tracking-[0.25em] text-sky-600 dark:text-sky-400">
                                                        {activity.acronym} • {activity.year}
                                                    </div>
                                                    <h4 className="text-xl sm:text-2xl font-black tracking-tight text-foreground group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors leading-snug">
                                                        {activity.title}
                                                    </h4>
                                                    <p className="text-sm sm:text-base font-medium text-muted-foreground leading-relaxed">
                                                        {activity.description}
                                                    </p>
                                                </div>

                                                {/* Skill / Focus Pills */}
                                                <div className="flex flex-wrap gap-2">
                                                    {activity.highlights.map((tag, tagIdx) => (
                                                        <span
                                                            key={tagIdx}
                                                            className="px-3 py-1 rounded-xl bg-secondary/75 dark:bg-white/5 border border-black/5 dark:border-white/10 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-foreground/80"
                                                        >
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Certificate Preview Strip */}
                                            <div className="mt-6 pt-5 border-t border-black/5 dark:border-white/10">
                                                <div className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-secondary/60 dark:bg-white/[0.03] border border-black/5 dark:border-white/10 group-hover:border-sky-500/30 transition-colors">
                                                    <div className="flex items-center gap-3 min-w-0">
                                                        <div
                                                            className={`w-10 h-10 rounded-xl bg-gradient-to-br ${activity.gradientFrom} ${activity.gradientTo} flex items-center justify-center text-white flex-shrink-0 shadow-md shadow-sky-500/20`}
                                                        >
                                                            <Award size={18} />
                                                        </div>
                                                        <div className="min-w-0">
                                                            <p className="text-xs font-black uppercase tracking-wider text-foreground truncate">
                                                                Participation Certificate
                                                            </p>
                                                            <p className="text-[11px] font-semibold text-muted-foreground truncate">
                                                                {activity.certificateUrl
                                                                    ? "Verified certificate attached"
                                                                    : "Click to view certificate"}
                                                            </p>
                                                        </div>
                                                    </div>

                                                    <button
                                                        type="button"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setModalData({
                                                                title: activity.title,
                                                                subtitle: `${activity.acronym} ${activity.year} • Certificate`,
                                                                badge: activity.eventType,
                                                                imageUrl: activity.certificateUrl || undefined,
                                                                activity,
                                                            });
                                                        }}
                                                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-[10px] sm:text-xs font-black uppercase tracking-wider transition-colors flex-shrink-0 shadow-md shadow-sky-600/20"
                                                    >
                                                        View
                                                        <ExternalLink size={12} />
                                                    </button>
                                                </div>
                                            </div>
                                        </GlowCard>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {/* 3. Professional Courses Section */}
                        {showCertifications && (
                            <motion.div
                                initial={{ opacity: 0, y: 24 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                                className="space-y-6"
                            >
                                <div className="flex items-center justify-between gap-4">
                                    <h3 className="text-base sm:text-xl font-black uppercase tracking-widest text-foreground/80 pl-4 border-l-4 border-emerald-500">
                                        Professional Courses
                                    </h3>
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
                                        03 • Verified Certificates
                                    </span>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                                    {certificationItems.map((item, idx) => (
                                        <GlowCard
                                            key={idx}
                                            glowColor={item.borderGlow}
                                            onClick={() =>
                                                item.certificateUrl &&
                                                setModalData({
                                                    title: item.degree,
                                                    subtitle: `${item.institution} • ${item.period}`,
                                                    badge: item.status,
                                                    imageUrl: item.certificateUrl,
                                                })
                                            }
                                            className="group h-full flex flex-col justify-between rounded-[2rem] bg-white/85 dark:bg-[#0a0f1d]/85 backdrop-blur-xl border border-black/10 dark:border-white/10 ring-1 ring-inset ring-white/60 dark:ring-white/10 hover:border-sky-500/40 p-6 sm:p-8 shadow-[0_20px_50px_-15px_rgba(124,58,237,0.14)] dark:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.7)] cursor-pointer transition-colors"
                                        >
                                            <div className="space-y-5">
                                                <div className="flex items-start justify-between gap-4">
                                                    <div className="">
                                                        <div
                                                            className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.gradient} p-[1px] shadow-lg group-hover:scale-110 transition-transform duration-300`}
                                                        >
                                                            <div className="w-full h-full rounded-[15px] bg-white dark:bg-[#0b1121] flex items-center justify-center">
                                                                <item.icon size={26} className={item.color} />
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div className="flex flex-wrap items-center justify-end gap-2">
                                                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[10px] sm:text-xs font-black uppercase tracking-wider">
                                                            <CheckCircle2 size={12} />
                                                            {item.status}
                                                        </span>
                                                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/5 dark:bg-white/5 text-muted-foreground text-[10px] sm:text-xs font-black uppercase tracking-wider">
                                                            <Calendar size={12} />
                                                            {item.period}
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="space-y-2">
                                                    <h4 className="text-xl sm:text-2xl font-black tracking-tight text-foreground group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors leading-snug">
                                                        {item.degree}
                                                    </h4>
                                                    <div className="flex items-center gap-3 text-sm font-bold text-muted-foreground">
                                                        <span className="text-foreground/85">{item.institution}</span>
                                                        <span>•</span>
                                                        <span className="inline-flex items-center gap-1">
                                                            <MapPin size={13} className="text-sky-500" />
                                                            {item.location}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Interactive Certificate Preview Footer */}
                                            {item.certificateUrl && (
                                                <div className="mt-6 pt-5 border-t border-black/5 dark:border-white/10">
                                                    <div className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-secondary/60 dark:bg-white/[0.03] border border-black/5 dark:border-white/10 group-hover:border-sky-500/30 transition-colors">
                                                        <div className="flex items-center gap-3 min-w-0">
                                                            <div
                                                                className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center text-white flex-shrink-0 shadow-md`}
                                                            >
                                                                <Award size={18} />
                                                            </div>
                                                            <div className="min-w-0">
                                                                <p className="text-xs font-black uppercase tracking-wider text-foreground truncate">
                                                                    Official Certificate
                                                                </p>
                                                                <p className="text-[11px] font-semibold text-muted-foreground truncate">
                                                                    Click to inspect credential
                                                                </p>
                                                            </div>
                                                        </div>

                                                        <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 group-hover:bg-sky-500 text-white text-[10px] sm:text-xs font-black uppercase tracking-wider transition-colors flex-shrink-0 shadow-md shadow-sky-600/20">
                                                            Preview
                                                            <ExternalLink size={12} />
                                                        </span>
                                                    </div>
                                                </div>
                                            )}
                                        </GlowCard>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                       
                    </div>
                </div>
            </section>

            {/* Certificate Preview Modal */}
            <AnimatePresence>
                {modalData && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
                        onClick={() => setModalData(null)}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="credential-modal-title"
                    >
                        <motion.div
                            initial={{ scale: 0.92, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.92, opacity: 0, y: 20 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            className="relative max-w-3xl w-full bg-white dark:bg-[#090d16] rounded-[2rem] p-4 sm:p-6 shadow-2xl border border-black/10 dark:border-white/10"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                type="button"
                                onClick={() => setModalData(null)}
                                className="absolute -top-3 -right-3 w-10 h-10 bg-sky-600 hover:bg-sky-700 text-white rounded-full flex items-center justify-center transition-colors shadow-lg z-20"
                                aria-label="Close certificate preview"
                            >
                                <X size={20} />
                            </button>

                            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-black/5 dark:border-white/10 pr-4">
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-[0.25em] text-sky-600 dark:text-sky-400">
                                        {modalData.subtitle}
                                    </p>
                                    <h3
                                        id="credential-modal-title"
                                        className="text-base sm:text-xl font-black text-foreground tracking-tight"
                                    >
                                        {modalData.title}
                                    </h3>
                                </div>
                                <span className="px-3 py-1 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20 text-[10px] font-black uppercase tracking-wider">
                                    {modalData.badge}
                                </span>
                            </div>

                            {modalData.imageUrl ? (
                                <div className="space-y-4">
                                    <div className="w-full h-[60vh] flex items-center justify-center bg-gray-100 dark:bg-slate-900 rounded-2xl overflow-hidden relative">
                                        <Image
                                            src={modalData.imageUrl}
                                            width={900}
                                            height={650}
                                            alt={`${modalData.title} Certificate`}
                                            className="max-w-full max-h-full object-contain p-2"
                                        />
                                    </div>
                                    <div className="flex justify-end">
                                        <a
                                            href={modalData.imageUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-black uppercase tracking-wider transition-colors"
                                        >
                                            Open Full Image <ExternalLink size={14} />
                                        </a>
                                    </div>
                                </div>
                            ) : modalData.activity ? (
                                <div className="space-y-4">
                                    <div className="relative rounded-2xl p-6 sm:p-10 bg-gradient-to-br from-slate-50 via-white to-sky-50/60 dark:from-[#0f172a] dark:via-[#0b1120] dark:to-[#13102b] border-2 border-sky-500/30 overflow-hidden text-center shadow-inner">
                                        <div className="absolute inset-3 rounded-xl border border-dashed border-sky-500/25 pointer-events-none" />

                                        <div className="relative z-10 max-w-xl mx-auto space-y-5 py-2 sm:py-4">
                                            <div className="flex justify-center">
                                                {modalData.activity.logoUrl ? (
                                                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white p-2 border border-sky-500/20 shadow-lg shadow-sky-500/15 flex items-center justify-center overflow-hidden">
                                                        <Image
                                                            src={modalData.activity.logoUrl}
                                                            alt={`${modalData.activity.acronym} logo`}
                                                            width={96}
                                                            height={96}
                                                            className="w-full h-full object-contain"
                                                        />
                                                    </div>
                                                ) : (
                                                    <div
                                                        className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br ${modalData.activity.gradientFrom} ${modalData.activity.gradientTo} flex items-center justify-center text-white shadow-lg shadow-sky-500/25`}
                                                    >
                                                        <Award size={30} />
                                                    </div>
                                                )}
                                            </div>

                                            <div className="space-y-1.5">
                                                <p className="text-[10px] sm:text-xs font-black uppercase tracking-[0.35em] text-sky-600 dark:text-sky-400">
                                                    Certificate of Participation
                                                </p>
                                                <h4 className="text-2xl sm:text-4xl font-black tracking-tight text-foreground">
                                                    Sharmin Akter Reka
                                                </h4>
                                            </div>

                                            <p className="text-xs sm:text-base font-medium text-muted-foreground leading-relaxed px-2">
                                                {modalData.activity.description}
                                            </p>

                                            <div className="pt-3 flex flex-wrap items-center justify-center gap-3 text-[10px] sm:text-xs font-black uppercase tracking-widest">
                                                <span className="px-4 py-1.5 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20">
                                                    {modalData.activity.acronym} {modalData.activity.year}
                                                </span>
                                                <span className="px-4 py-1.5 rounded-full bg-black/5 dark:bg-white/5 text-foreground/80 border border-black/5 dark:border-white/10">
                                                    {modalData.activity.eventType}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ) : null}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

