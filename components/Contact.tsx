/* eslint-disable react/no-unescaped-entities */
"use client";

import { useRef, useState } from "react";
import { Mail, Phone, MapPin, Send, MessageSquare, User, Linkedin, Github, Sparkles } from "lucide-react";
import toast from "react-hot-toast";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";

type FormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export function Contact() {
    const formRef = useRef<HTMLFormElement>(null);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState<FormData>({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!formRef.current || loading) return;

        try {
            setLoading(true);
            toast.loading("Sending message...", { id: "sendToast" });

            await emailjs.sendForm(
                process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
                process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
                formRef.current,
                process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
            );

            toast.success("Message sent successfully!", { id: "sendToast" });

            setFormData({
                name: "",
                email: "",
                subject: "",
                message: "",
            });

            formRef.current.reset();
        } catch (err) {
            console.error(err);
            toast.error("Failed to send message. Please try again.", { id: "sendToast" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <section id="contact" className="py-24 sm:py-32 px-4 sm:px-6 relative overflow-hidden bg-background">
            {/* Ambient Background Lighting */}
            <div className="absolute top-1/3 left-10 w-96 h-96 bg-purple-600/10 dark:bg-purple-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-600/10 dark:bg-blue-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />

            <div className="max-w-7xl mx-auto z-10 relative">
                <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="text-center mb-16 sm:mb-24 space-y-4"
                >
                    <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-purple-500/20 bg-white/60 dark:bg-white/5 backdrop-blur-md shadow-lg shadow-purple-500/5 text-purple-600 dark:text-purple-400 text-[10px] font-black uppercase tracking-[0.3em]">
                        <Sparkles size={14} /> Get In Touch
                    </div>
                    <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter uppercase bg-clip-text text-transparent bg-gradient-to-b from-black to-black/20  dark:from-white dark:to-white/20">
                        Let's Work <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-purple-400 dark:to-blue-400">Together.</span>
                    </h2>
                    <p className="text-muted-foreground font-semibold text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                        Have a project in mind? Let's discuss how we can create something extraordinary together.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
                    {/* Contact Info */}
                    <motion.div 
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        className="space-y-8"
                    >
                        <div className="p-8 sm:p-10 rounded-[2rem] sm:rounded-[2.5rem] bg-white/80 dark:bg-[#0a0f1d]/80 backdrop-blur-xl border border-black/5 dark:border-white/10 shadow-xl shadow-purple-500/5">
                            <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight mb-8">Contact Info</h3>
                            <div className="space-y-6">
                                <a href="mailto:rekasharmin46@gmail.com" className="flex items-center gap-5 group">
                                    <div className="w-12 sm:w-14 h-12 sm:h-14 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform duration-300">
                                        <Mail size={22} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-0.5">Email</p>
                                        <p className="text-base sm:text-lg font-bold text-foreground group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">rekasharmin46@gmail.com</p>
                                    </div>
                                </a>

                                <div className="flex items-center gap-5 group">
                                    <div className="w-12 sm:w-14 h-12 sm:h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform duration-300">
                                        <Phone size={22} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-0.5">Phone</p>
                                        <p className="text-base sm:text-lg font-bold text-foreground">+8801798409071</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-5 group">
                                    <div className="w-12 sm:w-14 h-12 sm:h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform duration-300">
                                        <MapPin size={22} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-0.5">Location</p>
                                        <p className="text-base sm:text-lg font-bold text-foreground">Dhaka, Bangladesh</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="p-8 sm:p-10 rounded-[2rem] sm:rounded-[2.5rem] bg-white/80 dark:bg-[#0a0f1d]/80 backdrop-blur-xl border border-black/5 dark:border-white/10 shadow-xl shadow-purple-500/5">
                            <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight mb-6">Social Profiles</h3>
                            <div className="flex gap-4">
                                <motion.a 
                                    whileHover={{ scale: 1.08, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                    href="https://www.linkedin.com/in/sharmin-rika-2b17a42b4/" 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 hover:border-purple-500 text-foreground hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                                >
                                    <Linkedin size={22} />
                                </motion.a>
                                <motion.a 
                                    whileHover={{ scale: 1.08, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                    href="https://github.com/Rika4698" 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 hover:border-purple-500 text-foreground hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                                >
                                    <Github size={22} />
                                </motion.a>
                                <motion.a 
                                    whileHover={{ scale: 1.08, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                    href="mailto:rekasharmin46@gmail.com" 
                                    className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 hover:border-purple-500 text-foreground hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                                >
                                    <Mail size={22} />
                                </motion.a>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div 
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        className="relative"
                    >
                        <form 
                            ref={formRef} 
                            onSubmit={sendEmail} 
                            className="p-8 sm:p-12 rounded-[2rem] sm:rounded-[2.5rem] bg-white/80 dark:bg-[#0a0f1d]/80 backdrop-blur-xl border border-black/5 dark:border-white/10 shadow-2xl space-y-6"
                        >
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground pl-2">Name</label>
                                    <div className="relative group">
                                        <User size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-purple-600 transition-colors" />
                                        <input 
                                            type="text"  
                                            name="name" 
                                            required 
                                            placeholder="Enter Name"  
                                            value={formData.name}
                                            onChange={handleInputChange} 
                                            className="w-full pl-12 pr-5 py-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 focus:border-purple-500/80 outline-none transition-colors font-semibold text-sm" 
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground pl-2">Email</label>
                                    <div className="relative group">
                                        <Mail size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-purple-600 transition-colors" />
                                        <input 
                                            type="email"  
                                            name="email" 
                                            required 
                                            placeholder="Enter Email"  
                                            value={formData.email}
                                            onChange={handleInputChange} 
                                            className="w-full pl-12 pr-5 py-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 focus:border-purple-500/80 outline-none transition-colors font-semibold text-sm" 
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-black uppercase tracking-widest text-muted-foreground pl-2">Subject</label>
                                <div className="relative group">
                                    <MessageSquare size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-purple-600 transition-colors" />
                                    <input 
                                        type="text" 
                                        name="subject" 
                                        required 
                                        placeholder="Project Inquiry" 
                                        value={formData.subject}
                                        onChange={handleInputChange} 
                                        className="w-full pl-12 pr-5 py-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 focus:border-purple-500/80 outline-none transition-colors font-semibold text-sm" 
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-black uppercase tracking-widest text-muted-foreground pl-2">Message</label>
                                <textarea 
                                    rows={5} 
                                    name="message" 
                                    required 
                                    placeholder="Tell me about your project..." 
                                    value={formData.message}
                                    onChange={handleInputChange} 
                                    className="w-full p-5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 focus:border-purple-500/80 outline-none transition-colors font-semibold text-sm resize-none" 
                                />
                            </div>

                            <motion.button  
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                type="submit" 
                                disabled={loading}
                                className="w-full py-4 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-extrabold uppercase tracking-wider text-xs transition-colors flex items-center justify-center gap-2 shadow-lg shadow-purple-600/30 disabled:opacity-50"
                            >
                                {loading ? "Sending..." : "Send Message"} <Send size={16} />
                            </motion.button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

