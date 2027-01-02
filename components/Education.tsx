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



