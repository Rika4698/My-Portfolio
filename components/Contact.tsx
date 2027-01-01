// /* eslint-disable react/no-unescaped-entities */
// "use client";

// import { useRef, useState } from "react";
// import { Mail, Phone, MapPin, Send, MessageSquare, User, Linkedin, Github, Sparkles } from "lucide-react";
// import toast from "react-hot-toast";
// import emailjs from "@emailjs/browser";
// import { motion } from "framer-motion";

// type FormData = {
//   name: string;
//   email: string;
//   subject: string;
//   message: string;
// };

// export function Contact() {
//     const formRef = useRef<HTMLFormElement>(null);
//     const [loading, setLoading] = useState(false);
//     const [formData, setFormData] = useState<FormData>({
//         name: "",
//         email: "",
//         subject: "",
//         message: "",
//     });

//     const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//         const { name, value } = e.target;
//         setFormData((prev) => ({
//             ...prev,
//             [name]: value,
//         }));
//     };

//     const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
//         e.preventDefault();

//         if (!formRef.current || loading) return;

//         try {
//             setLoading(true);
//             toast.loading("Sending message...", { id: "sendToast" });

//             await emailjs.sendForm(
//                 process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
//                 process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
//                 formRef.current,
//                 process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
//             );

//             toast.success("Message sent successfully!", { id: "sendToast" });

//             setFormData({
//                 name: "",
//                 email: "",
//                 subject: "",
//                 message: "",
//             });

//             formRef.current.reset();
//         } catch (err) {
//             console.error(err);
//             toast.error("Failed to send message. Please try again.", { id: "sendToast" });
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <section id="contact" className="py-24 sm:py-32 px-4 sm:px-6 relative overflow-hidden bg-background">
//             {/* Ambient Background Lighting */}
//             <div className="absolute top-1/3 left-10 w-96 h-96 bg-purple-600/10 dark:bg-purple-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />
//             <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-600/10 dark:bg-blue-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />

//             <div className="max-w-7xl mx-auto z-10 relative">
//                 <motion.div 
//                     initial={{ opacity: 0, y: -20 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     viewport={{ once: true, amount: 0.3 }}
//                     transition={{ duration: 0.7, ease: "easeOut" }}
//                     className="text-center mb-16 sm:mb-24 space-y-4"
//                 >
//                     <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-purple-500/20 bg-white/60 dark:bg-white/5 backdrop-blur-md shadow-lg shadow-purple-500/5 text-purple-600 dark:text-purple-400 text-[10px] font-black uppercase tracking-[0.3em]">
//                         <Sparkles size={14} /> Get In Touch
//                     </div>
//                     <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter uppercase bg-clip-text text-transparent bg-gradient-to-b from-black to-black/20  dark:from-white dark:to-white/20">
//                         Let's Work <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-purple-400 dark:to-blue-400">Together.</span>
//                     </h2>
//                     <p className="text-muted-foreground font-semibold text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
//                         Have a project in mind? Let's discuss how we can create something extraordinary together.
//                     </p>
//                 </motion.div>

//                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
//                     {/* Contact Info */}
//                     <motion.div 
//                         initial={{ opacity: 0, x: -40 }}
//                         whileInView={{ opacity: 1, x: 0 }}
//                         viewport={{ once: true, amount: 0.2 }}
//                         transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
//                         className="space-y-8"
//                     >
//                         <div className="p-8 sm:p-10 rounded-[2rem] sm:rounded-[2.5rem] bg-white/80 dark:bg-[#0a0f1d]/80 backdrop-blur-xl border border-black/5 dark:border-white/10 shadow-xl shadow-purple-500/5">
//                             <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight mb-8">Contact Info</h3>
//                             <div className="space-y-6">
//                                 <a href="mailto:rekasharmin46@gmail.com" className="flex items-center gap-5 group">
//                                     <div className="w-12 sm:w-14 h-12 sm:h-14 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform duration-300">
//                                         <Mail size={22} />
//                                     </div>
//                                     <div>
//                                         <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-0.5">Email</p>
//                                         <p className="text-base sm:text-lg font-bold text-foreground group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">rekasharmin46@gmail.com</p>
//                                     </div>
//                                 </a>

//                                 <div className="flex items-center gap-5 group">
//                                     <div className="w-12 sm:w-14 h-12 sm:h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform duration-300">
//                                         <Phone size={22} />
//                                     </div>
//                                     <div>
//                                         <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-0.5">Phone</p>
//                                         <p className="text-base sm:text-lg font-bold text-foreground">+8801798409071</p>
//                                     </div>
//                                 </div>

//                                 <div className="flex items-center gap-5 group">
//                                     <div className="w-12 sm:w-14 h-12 sm:h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform duration-300">
//                                         <MapPin size={22} />
//                                     </div>
//                                     <div>
//                                         <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-0.5">Location</p>
//                                         <p className="text-base sm:text-lg font-bold text-foreground">Dhaka, Bangladesh</p>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>

//                         <div className="p-8 sm:p-10 rounded-[2rem] sm:rounded-[2.5rem] bg-white/80 dark:bg-[#0a0f1d]/80 backdrop-blur-xl border border-black/5 dark:border-white/10 shadow-xl shadow-purple-500/5">
//                             <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight mb-6">Social Profiles</h3>
//                             <div className="flex gap-4">
//                                 <motion.a 
//                                     whileHover={{ scale: 1.08, y: -2 }}
//                                     whileTap={{ scale: 0.95 }}
//                                     href="https://www.linkedin.com/in/sharmin-rika-2b17a42b4/" 
//                                     target="_blank" 
//                                     rel="noopener noreferrer" 
//                                     className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 hover:border-purple-500 text-foreground hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
//                                 >
//                                     <Linkedin size={22} />
//                                 </motion.a>
//                                 <motion.a 
//                                     whileHover={{ scale: 1.08, y: -2 }}
//                                     whileTap={{ scale: 0.95 }}
//                                     href="https://github.com/Rika4698" 
//                                     target="_blank" 
//                                     rel="noopener noreferrer" 
//                                     className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 hover:border-purple-500 text-foreground hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
//                                 >
//                                     <Github size={22} />
//                                 </motion.a>
//                                 <motion.a 
//                                     whileHover={{ scale: 1.08, y: -2 }}
//                                     whileTap={{ scale: 0.95 }}
//                                     href="mailto:rekasharmin46@gmail.com" 
//                                     className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 hover:border-purple-500 text-foreground hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
//                                 >
//                                     <Mail size={22} />
//                                 </motion.a>
//                             </div>
//                         </div>
//                     </motion.div>

//                     {/* Contact Form */}
//                     <motion.div 
//                         initial={{ opacity: 0, x: 40 }}
//                         whileInView={{ opacity: 1, x: 0 }}
//                         viewport={{ once: true, amount: 0.2 }}
//                         transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
//                         className="relative"
//                     >
//                         <form 
//                             ref={formRef} 
//                             onSubmit={sendEmail} 
//                             className="p-8 sm:p-12 rounded-[2rem] sm:rounded-[2.5rem] bg-white/80 dark:bg-[#0a0f1d]/80 backdrop-blur-xl border border-black/5 dark:border-white/10 shadow-2xl space-y-6"
//                         >
//                             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//                                 <div className="space-y-2">
//                                     <label className="text-xs font-black uppercase tracking-widest text-muted-foreground pl-2">Name</label>
//                                     <div className="relative group">
//                                         <User size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-purple-600 transition-colors" />
//                                         <input 
//                                             type="text"  
//                                             name="name" 
//                                             required 
//                                             placeholder="Enter Name"  
//                                             value={formData.name}
//                                             onChange={handleInputChange} 
//                                             className="w-full pl-12 pr-5 py-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 focus:border-purple-500/80 outline-none transition-colors font-semibold text-sm" 
//                                         />
//                                     </div>
//                                 </div>
//                                 <div className="space-y-2">
//                                     <label className="text-xs font-black uppercase tracking-widest text-muted-foreground pl-2">Email</label>
//                                     <div className="relative group">
//                                         <Mail size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-purple-600 transition-colors" />
//                                         <input 
//                                             type="email"  
//                                             name="email" 
//                                             required 
//                                             placeholder="Enter Email"  
//                                             value={formData.email}
//                                             onChange={handleInputChange} 
//                                             className="w-full pl-12 pr-5 py-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 focus:border-purple-500/80 outline-none transition-colors font-semibold text-sm" 
//                                         />
//                                     </div>
//                                 </div>
//                             </div>

//                             <div className="space-y-2">
//                                 <label className="text-xs font-black uppercase tracking-widest text-muted-foreground pl-2">Subject</label>
//                                 <div className="relative group">
//                                     <MessageSquare size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-purple-600 transition-colors" />
//                                     <input 
//                                         type="text" 
//                                         name="subject" 
//                                         required 
//                                         placeholder="Project Inquiry" 
//                                         value={formData.subject}
//                                         onChange={handleInputChange} 
//                                         className="w-full pl-12 pr-5 py-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 focus:border-purple-500/80 outline-none transition-colors font-semibold text-sm" 
//                                     />
//                                 </div>
//                             </div>

//                             <div className="space-y-2">
//                                 <label className="text-xs font-black uppercase tracking-widest text-muted-foreground pl-2">Message</label>
//                                 <textarea 
//                                     rows={5} 
//                                     name="message" 
//                                     required 
//                                     placeholder="Tell me about your project..." 
//                                     value={formData.message}
//                                     onChange={handleInputChange} 
//                                     className="w-full p-5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 focus:border-purple-500/80 outline-none transition-colors font-semibold text-sm resize-none" 
//                                 />
//                             </div>

//                             <motion.button  
//                                 whileHover={{ scale: 1.02 }}
//                                 whileTap={{ scale: 0.98 }}
//                                 type="submit" 
//                                 disabled={loading}
//                                 className="w-full py-4 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-extrabold uppercase tracking-wider text-xs transition-colors flex items-center justify-center gap-2 shadow-lg shadow-purple-600/30 disabled:opacity-50"
//                             >
//                                 {loading ? "Sending..." : "Send Message"} <Send size={16} />
//                             </motion.button>
//                         </form>
//                     </motion.div>
//                 </div>
//             </div>
//         </section>
//     );
// }





"use client";

import { useRef, useState } from "react";
import {
    Mail,
    Phone,
    MapPin,
    Send,
    Linkedin,
    Github,
    Sparkles,
    Copy,
    Download,
    Loader2,
} from "lucide-react";
import toast from "react-hot-toast";
import emailjs from "@emailjs/browser";
import { motion, useReducedMotion } from "framer-motion";
import { GlowCard } from "./GlowCard";

type FormData = {
    name: string;
    email: string;
    subject: string;
    message: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const EMAIL = "rekasharmin46@gmail.com";
const PHONE = "+8801798409071";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(data: FormData): FormErrors {
    const errors: FormErrors = {};
    if (data.name.trim().length < 2) errors.name = "Please enter your name.";
    if (!EMAIL_PATTERN.test(data.email.trim())) errors.email = "Please enter a valid email address.";
    if (data.subject.trim().length < 3) errors.subject = "Please add a short subject.";
    if (data.message.trim().length < 5) errors.message = "Message should be at least 5 characters.";
    return errors;
}

const contactItems = [
    {
        icon: Mail,
        label: "Email",
        value: EMAIL,
        href: `mailto:${EMAIL}`,
        copy: EMAIL,
    },
    {
        icon: Phone,
        label: "Phone",
        value: PHONE,
        href: `tel:${PHONE}`,
        copy: PHONE,
    },
    {
        icon: MapPin,
        label: "Location",
        value: "Dhaka, Bangladesh",
        href: undefined,
        copy: undefined,
    },
];

const inputBase =
    "peer w-full rounded-xl border bg-white/70 px-4 pb-2.5 pt-6 text-sm font-semibold text-slate-900 outline-none backdrop-blur-md transition-all placeholder-transparent dark:bg-white/[0.04] dark:text-white";
const inputOk =
    "border-black/10 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/15 dark:border-white/10 dark:focus:border-sky-400 dark:focus:ring-sky-400/15";
const inputBad = "border-rose-500/70 focus:border-rose-500 focus:ring-4 focus:ring-rose-500/15";
const labelBase =
    "pointer-events-none absolute left-4 top-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 transition-all peer-placeholder-shown:top-[1.1rem] peer-placeholder-shown:text-xs peer-placeholder-shown:tracking-widest peer-focus:top-2 peer-focus:text-[10px] peer-focus:tracking-[0.2em] peer-focus:text-blue-600 dark:text-slate-400 dark:peer-focus:text-sky-400";

export function Contact() {
    const formRef = useRef<HTMLFormElement>(null);
    const shouldReduceMotion = useReducedMotion();
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<FormErrors>({});
    const [formData, setFormData] = useState<FormData>({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name as keyof FormData]) {
            setErrors((prev) => ({ ...prev, [name]: undefined }));
        }
    };

    const copyValue = async (value: string, label: string) => {
        try {
            await navigator.clipboard.writeText(value);
            toast.success(`${label} copied to clipboard`);
        } catch {
            toast.error("Couldn't copy. Please copy it manually.");
        }
    };

    const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!formRef.current || loading) return;

        const found = validate(formData);
        setErrors(found);
        if (Object.keys(found).length > 0) {
            toast.error("Please fix the highlighted fields.");
            return;
        }

        const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
        const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
        const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

        if (!serviceId || !templateId || !publicKey) {
            toast.error(`Contact form isn't configured. Please email me at ${EMAIL}.`);
            return;
        }

        try {
            setLoading(true);
            toast.loading("Sending message...", { id: "sendToast" });
            await emailjs.sendForm(serviceId, templateId, formRef.current, publicKey);
            toast.success("Message sent successfully!", { id: "sendToast" });
            setFormData({ name: "", email: "", subject: "", message: "" });
            setErrors({});
            formRef.current.reset();
        } catch (err) {
            console.error(err);
            toast.error("Failed to send message. Please try again.", { id: "sendToast" });
        } finally {
            setLoading(false);
        }
    };

    const fieldError = (key: keyof FormData) =>
        errors[key] ? (
            <p id={`${key}-error`} role="alert" className="mt-1.5 text-xs font-bold text-rose-500">
                {errors[key]}
            </p>
        ) : null;

    return (
        <section id="contact" className="relative overflow-hidden px-4 py-24 sm:px-6 sm:py-32">
            <div aria-hidden="true" className="space-grid pointer-events-none absolute inset-0 -z-10" />
            <div className="pointer-events-none absolute left-10 top-1/3 -z-10 h-96 w-96 rounded-full bg-blue-600/10 blur-[140px] dark:bg-blue-500/15" />
            <div className="pointer-events-none absolute bottom-10 right-10 -z-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-[140px]" />

            <div className="relative z-10 mx-auto max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="mb-14 space-y-4 text-center sm:mb-20"
                >
                    <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-white/80 px-5 py-2 text-[10px] font-black uppercase tracking-[0.28em] text-blue-600 shadow-lg shadow-blue-500/5 backdrop-blur-md dark:bg-white/5 dark:text-sky-400">
                        <Sparkles size={14} /> Get In Touch
                    </div>
                    <h2 className="bg-gradient-to-b from-slate-900 to-slate-900/35 bg-clip-text text-4xl font-black uppercase tracking-tighter text-transparent dark:from-white dark:to-white/25 sm:text-6xl md:text-7xl">
                        Let&apos;s Work{" "}
                        <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent dark:from-blue-400 dark:to-cyan-300">
                            Together.
                        </span>
                    </h2>
                    <p className="mx-auto max-w-2xl text-base font-semibold leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
                        Hiring for a Front-End, Full-Stack or MERN role? Send a message or reach me
                        directly. I&apos;d love to hear about your team.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
                    {/* ── Left: Mission-control info panel ── */}
                    <motion.div
                        initial={{ opacity: 0, x: -36 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        className="lg:col-span-5"
                    >
                        <GlowCard
                            glowColor="rgba(56, 189, 248, 0.2)"
                            containerClassName="h-full"
                            className="relative h-full overflow-hidden rounded-3xl border border-black/10 bg-white/75 p-6 shadow-[0_30px_70px_-30px_rgba(37,99,235,0.45)] backdrop-blur-xl dark:border-white/10 dark:bg-[#060b18]/80 sm:p-8"
                        >
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br from-blue-500/30 to-cyan-400/20 blur-3xl"
                            />

                            <div className="relative space-y-8">
                                <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.22em] text-emerald-600 dark:text-emerald-400">
                                    <span className="relative flex h-2 w-2">
                                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                                        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                                    </span>
                                    Open to opportunities
                                </div>

                                <div>
                                    <h3 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                                        Ready for launch?
                                    </h3>
                                    <p className="mt-2 text-sm font-semibold leading-relaxed text-slate-600 dark:text-slate-300">
                                        Junior Web Developer with hands-on React, Next.js and MERN experience.
                                        Reach out through any channel below.
                                    </p>
                                </div>

                                <ul className="space-y-5">
                                    {contactItems.map((item) => {
                                        const content = (
                                            <>
                                                <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/30">
                                                    <item.icon size={20} />
                                                </span>
                                                <span className="min-w-0 text-left">
                                                    <span className="block text-[10px] font-black uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">
                                                        {item.label}
                                                    </span>
                                                    <span className="block truncate text-sm font-bold text-slate-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-sky-400 sm:text-base">
                                                        {item.value}
                                                    </span>
                                                </span>
                                            </>
                                        );
                                        return (
                                            <li key={item.label} className="flex items-center gap-2">
                                                {item.href ? (
                                                    <a
                                                        href={item.href}
                                                        className="group flex min-w-0 flex-1 items-center gap-4"
                                                    >
                                                        {content}
                                                    </a>
                                                ) : (
                                                    <div className="group flex min-w-0 flex-1 items-center gap-4">
                                                        {content}
                                                    </div>
                                                )}
                                                {item.copy && (
                                                    <button
                                                        type="button"
                                                        onClick={() => copyValue(item.copy!, item.label)}
                                                        aria-label={`Copy ${item.label}`}
                                                        className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-black/10 text-slate-500 transition-colors hover:border-blue-500/50 hover:text-blue-600 dark:border-white/10 dark:text-slate-400 dark:hover:text-sky-400"
                                                    >
                                                        <Copy size={14} />
                                                    </button>
                                                )}
                                            </li>
                                        );
                                    })}
                                </ul>

                                <div className="flex flex-wrap items-center gap-3 border-t border-black/10 pt-6 dark:border-white/10">
                                    <a
                                        href="https://github.com/Rika4698"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="GitHub"
                                        className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white/80 text-slate-700 transition-all hover:-translate-y-1 hover:border-blue-500/50 hover:text-blue-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:text-sky-400"
                                    >
                                        <Github size={18} />
                                    </a>
                                    <a
                                        href="https://www.linkedin.com/in/sharmin-rika/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="LinkedIn"
                                        className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white/80 text-slate-700 transition-all hover:-translate-y-1 hover:border-blue-500/50 hover:text-blue-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:text-sky-400"
                                    >
                                        <Linkedin size={18} />
                                    </a>
                                    <a
                                        href="/Full Stack Developer Resume.pdf"
                                        download
                                        className="ml-auto inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-3 text-[11px] font-black uppercase tracking-widest text-blue-700 transition-colors hover:bg-blue-500/20 dark:text-sky-300"
                                    >
                                        <Download size={14} /> Resume
                                    </a>
                                </div>
                            </div>
                        </GlowCard>
                    </motion.div>

                    {/* ── Right: Message form ── */}
                    <motion.div
                        initial={{ opacity: 0, x: 36 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        className="lg:col-span-7"
                    >
                        <GlowCard
                            glowColor="rgba(37, 99, 235, 0.16)"
                            containerClassName="h-full"
                            className="relative h-full rounded-3xl border border-black/10 bg-white/75 p-6 shadow-[0_30px_70px_-30px_rgba(37,99,235,0.45)] backdrop-blur-xl dark:border-white/10 dark:bg-[#060b18]/80 sm:p-8 lg:p-10"
                        >
                            <form ref={formRef} onSubmit={sendEmail} noValidate className="space-y-5">
                                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                    <div>
                                        <div className="relative">
                                            <input
                                                id="contact-name"
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleInputChange}
                                                placeholder="Your name"
                                                autoComplete="name"
                                                aria-invalid={!!errors.name}
                                                aria-describedby={errors.name ? "name-error" : undefined}
                                                className={`${inputBase} ${errors.name ? inputBad : inputOk}`}
                                            />
                                            <label htmlFor="contact-name" className={labelBase}>
                                                Your name
                                            </label>
                                        </div>
                                        {fieldError("name")}
                                    </div>
                                    <div>
                                        <div className="relative">
                                            <input
                                                id="contact-email"
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleInputChange}
                                                placeholder="Your email"
                                                autoComplete="email"
                                                aria-invalid={!!errors.email}
                                                aria-describedby={errors.email ? "email-error" : undefined}
                                                className={`${inputBase} ${errors.email ? inputBad : inputOk}`}
                                            />
                                            <label htmlFor="contact-email" className={labelBase}>
                                                Your email
                                            </label>
                                        </div>
                                        {fieldError("email")}
                                    </div>
                                </div>

                                <div>
                                    <div className="relative">
                                        <input
                                            id="contact-subject"
                                            type="text"
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleInputChange}
                                            placeholder="Subject"
                                            aria-invalid={!!errors.subject}
                                            aria-describedby={errors.subject ? "subject-error" : undefined}
                                            className={`${inputBase} ${errors.subject ? inputBad : inputOk}`}
                                        />
                                        <label htmlFor="contact-subject" className={labelBase}>
                                            Subject
                                        </label>
                                    </div>
                                    {fieldError("subject")}
                                </div>

                                <div>
                                    <div className="relative">
                                        <textarea
                                            id="contact-message"
                                            name="message"
                                            rows={6}
                                            value={formData.message}
                                            onChange={handleInputChange}
                                            placeholder="Your message"
                                            aria-invalid={!!errors.message}
                                            aria-describedby={errors.message ? "message-error" : undefined}
                                            className={`${inputBase} resize-none ${errors.message ? inputBad : inputOk}`}
                                        />
                                        <label htmlFor="contact-message" className={labelBase}>
                                            Your message
                                        </label>
                                    </div>
                                    {fieldError("message")}
                                </div>

                                <motion.button
                                    type="submit"
                                    disabled={loading}
                                    whileHover={shouldReduceMotion || loading ? undefined : { scale: 1.02, y: -2 }}
                                    whileTap={loading ? undefined : { scale: 0.97 }}
                                    className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-8 py-4 text-xs font-black uppercase tracking-widest text-white shadow-[0_14px_30px_-8px_rgba(37,99,235,0.55)] transition-opacity disabled:cursor-not-allowed disabled:opacity-70"
                                >
                                    {loading ? (
                                        <>
                                            <Loader2 size={17} className="animate-spin" /> Sending...
                                        </>
                                    ) : (
                                        <>
                                            Send Message
                                            <Send
                                                size={16}
                                                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-1"
                                            />
                                        </>
                                    )}
                                </motion.button>
                            </form>
                        </GlowCard>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

