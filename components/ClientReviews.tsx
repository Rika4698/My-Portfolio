"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
    ChevronLeft,
    ChevronRight,
    ImagePlus,
    Maximize2,
    Quote,
    ShieldCheck,
    Sparkles,
    Star,
    X,
} from "lucide-react";
import {
    AnimatePresence,
    motion,
    useMotionTemplate,
    useMotionValue,
    useReducedMotion,
    useSpring,
} from "framer-motion";

export interface ClientReview {
    id: string;
    clientLabel: string;
    platform: string;
    projectType: string;
    rating: number;
    /**
     * Save your review screenshots inside `public/reviews/` (e.g. "/reviews/review-1.png")
     * or provide a hosted URL (e.g. "https://i.ibb.co.com/...") and update this field.
     */
    imageUrl: string;
    alt: string;
}

const clientReviews: ClientReview[] = [
    {
        id: "review-1",
        clientLabel: "Client Review 01",
        platform: "Direct Client",
        projectType: "Full-Stack Web Application",
        rating: 5,
        imageUrl: "/certificate/NGPC.jpeg",
        alt: "Client review screenshot 1 for Sharmin Akter Reka",
    },
    {
        id: "review-2",
        clientLabel: "Client Review 02",
        platform: "Frontend Collaboration",
        projectType: "Responsive UI & Animation",
        rating: 5,
        imageUrl: "",
        alt: "Client review screenshot 2 for Sharmin Akter Reka",
    },
    {
        id: "review-3",
        clientLabel: "Client Review 03",
        platform: "Verified Feedback",
        projectType: "MERN Stack Delivery",
        rating: 5,
        imageUrl: "",
        alt: "Client review screenshot 3 for Sharmin Akter Reka",
    },
];

function getCircularOffset(index: number, activeIndex: number, total: number): number {
    if (total <= 1) return 0;
    let diff = index - activeIndex;
    const half = total / 2;
    if (diff > half) diff -= total;
    if (diff < -half) diff += total;
    return diff;
}

interface ReviewPlaceholderProps {
    review: ClientReview;
    slotNumber: string;
    compact?: boolean;
}

function ReviewPlaceholder({
    review,
    slotNumber,
    compact = false,
}: ReviewPlaceholderProps) {
    return (
        <div className="relative w-full h-full flex flex-col items-center justify-center text-center px-6 py-8 bg-gradient-to-br from-[#f0f6ff] via-[#e6f1ff] to-[#dff4ff] dark:from-[#040d24] dark:via-[#061333] dark:to-[#04182e]">
            {/* Subtle Dashed Blueprint Frame */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 sm:inset-5 rounded-xl border border-dashed border-blue-500/30 dark:border-sky-400/25"
            />

            {/* Soft Radial Glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute w-48 h-48 rounded-full bg-blue-500/15 dark:bg-sky-400/15 blur-3xl"
            />

            <div className="relative z-10 flex flex-col items-center gap-3 sm:gap-4 max-w-md">
                <span className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-blue-600 via-sky-500 to-cyan-400 p-[1.5px] shadow-[0_0_28px_-6px_rgba(56,189,248,0.65)]">
                    <span className="w-full h-full rounded-full bg-white/95 dark:bg-[#040c21] flex items-center justify-center text-blue-600 dark:text-cyan-300">
                        <ImagePlus size={compact ? 18 : 22} />
                    </span>
                </span>

                <div className="flex items-center gap-1" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: review.rating }).map((_, i) => (
                        <Star
                            key={i}
                            size={compact ? 12 : 14}
                            className="fill-sky-500 text-sky-500 dark:fill-cyan-300 dark:text-cyan-300"
                        />
                    ))}
                </div>

                <div className="space-y-1.5">
                    <p className="text-[10px] font-mono font-bold uppercase tracking-[0.26em] text-blue-600 dark:text-sky-300">
                        Screenshot Slot {slotNumber}
                    </p>
                    <h4 className="text-base sm:text-xl font-black tracking-tight text-slate-900 dark:text-white">
                        {review.clientLabel}
                    </h4>
                    {!compact && (
                        <p className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 leading-relaxed">
                            Add your review image to{" "}
                            <code className="px-1.5 py-0.5 rounded bg-blue-500/10 dark:bg-sky-400/10 text-blue-700 dark:text-sky-200 font-mono text-[11px]">
                                public/reviews/review-{Number(slotNumber)}.png
                            </code>{" "}
                            and set its path in{" "}
                            <code className="px-1.5 py-0.5 rounded bg-blue-500/10 dark:bg-sky-400/10 text-blue-700 dark:text-sky-200 font-mono text-[11px]">
                                ClientReviews.tsx
                            </code>
                            .
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}

export function ClientReviews() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
    const shouldReduceMotion = useReducedMotion();

    const activeStageRef = useRef<HTMLDivElement>(null);
    const touchStartX = useRef<number | null>(null);

    const total = clientReviews.length;

    const rawRotateX = useMotionValue(0);
    const rawRotateY = useMotionValue(0);
    const glareX = useMotionValue(50);
    const glareY = useMotionValue(45);
    const glareOpacity = useMotionValue(0);

    const springConfig = { stiffness: 170, damping: 24, mass: 0.7 };
    const rotateX = useSpring(rawRotateX, springConfig);
    const rotateY = useSpring(rawRotateY, springConfig);
    const smoothGlareOpacity = useSpring(glareOpacity, { stiffness: 200, damping: 28 });

    const glareBackground = useMotionTemplate`radial-gradient(440px circle at ${glareX}% ${glareY}%, rgba(56, 189, 248, 0.2), transparent 70%)`;

    const handleNext = useCallback(() => {
        setActiveIndex((prev) => (prev + 1) % total);
    }, [total]);

    const handlePrev = useCallback(() => {
        setActiveIndex((prev) => (prev - 1 + total) % total);
    }, [total]);

    const handleLightboxNext = useCallback(() => {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % total));
    }, [total]);

    const handleLightboxPrev = useCallback(() => {
        setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + total) % total));
    }, [total]);

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (shouldReduceMotion || e.pointerType === "touch" || !activeStageRef.current) return;
        const rect = activeStageRef.current.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;

        rawRotateX.set((0.5 - py) * 11);
        rawRotateY.set((px - 0.5) * 13);
        glareX.set(px * 100);
        glareY.set(py * 100);
        glareOpacity.set(1);
    };

    const handlePointerLeave = () => {
        rawRotateX.set(0);
        rawRotateY.set(0);
        glareOpacity.set(0);
    };

    const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
        touchStartX.current = e.touches[0].clientX;
    };

    const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
        if (touchStartX.current === null) return;
        const deltaX = e.changedTouches[0].clientX - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(deltaX) < 42) return;
        if (deltaX < 0) handleNext();
        else handlePrev();
    };

    useEffect(() => {
        if (lightboxIndex === null) return;

        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setLightboxIndex(null);
            if (event.key === "ArrowRight") handleLightboxNext();
            if (event.key === "ArrowLeft") handleLightboxPrev();
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [lightboxIndex, handleLightboxNext, handleLightboxPrev]);

    const activeReview = clientReviews[activeIndex];

    return (
        <>
            <section
                id="reviews"
                className="py-24 sm:py-32 px-4 sm:px-6 relative overflow-hidden bg-transparent scroll-mt-20"
            >
                {/* Deep-Space Ambient Nebulae */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 w-[780px] h-[380px] bg-blue-600/12 dark:bg-blue-500/18 rounded-full blur-[160px] -z-10"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-12 left-10 w-[360px] h-[360px] bg-cyan-500/10 dark:bg-cyan-500/14 rounded-full blur-[140px] -z-10"
                />

                <div className="max-w-7xl mx-auto relative z-10">
                    {/* Section Header */}
                    <motion.div
                        initial={{ opacity: 0, y: -18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                        className="text-center mb-14 sm:mb-20 space-y-4"
                    >
                        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-blue-500/25 dark:border-sky-400/25 bg-white/70 dark:bg-blue-950/35 backdrop-blur-md shadow-lg shadow-blue-500/10 text-blue-600 dark:text-sky-300 text-[10px] font-black uppercase tracking-[0.3em]">
                            <Sparkles size={14} /> Client Testimonials
                        </div>

                        <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter uppercase bg-clip-text text-transparent bg-gradient-to-b from-slate-900 to-slate-900/35 dark:from-white dark:to-sky-200/35">
                            Client{" "}
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-400 dark:from-blue-400 dark:via-sky-300 dark:to-cyan-300">
                                Reviews.
                            </span>
                        </h2>

                        <p className="text-slate-600 dark:text-sky-100/70 font-semibold text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                            Authentic screenshot feedback from previous clients and collaborations. Click any review to zoom and read in full detail.
                        </p>

                        {/* Open Hairline Proof Telemetry Strip */}
                        <div className="pt-3 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-[11px] font-black uppercase tracking-[0.2em] text-slate-700 dark:text-sky-100/85">
                            <span className="inline-flex items-center gap-2">
                                <ShieldCheck size={15} className="text-blue-600 dark:text-cyan-300" />
                                Authentic Screenshots
                            </span>
                            <span
                                aria-hidden="true"
                                className="hidden sm:inline-block h-3.5 w-[1px] bg-blue-500/30"
                            />
                            <span className="inline-flex items-center gap-2">
                                <Quote size={14} className="text-sky-500 dark:text-sky-300" />
                                {total} Client Reviews
                            </span>
                            <span
                                aria-hidden="true"
                                className="hidden sm:inline-block h-3.5 w-[1px] bg-blue-500/30"
                            />
                            <span className="inline-flex items-center gap-2">
                                <Maximize2 size={13} className="text-blue-500 dark:text-blue-300" />
                                Click to Zoom
                            </span>
                        </div>
                    </motion.div>

                    {/* Top Hairline Telemetry Bar */}
                    <div className="border-t border-blue-500/15 dark:border-sky-400/15 pt-8 sm:pt-12">
                        {/* Open 3D Orbital Coverflow Stage (Zero Heavy Boxed Cards) */}
                        <div
                            className="relative w-full min-h-[300px] sm:min-h-[390px] lg:min-h-[460px] flex items-center justify-center [perspective:1500px] select-none"
                            onTouchStart={handleTouchStart}
                            onTouchEnd={handleTouchEnd}
                        >
                            {/* Rotating Deep-Space Orbital Halo Ring Behind Active Review */}
                            {!shouldReduceMotion && (
                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none hidden sm:flex absolute items-center justify-center inset-x-0 top-1/2 -translate-y-1/2 z-0"
                                >
                                    <div
                                        className="w-[460px] md:w-[620px] lg:w-[760px] h-[460px] md:h-[620px] lg:h-[760px]"
                                        style={{ transform: "rotateX(77deg)" }}
                                    >
                                        <motion.div
                                            animate={{ rotateZ: 360 }}
                                            transition={{
                                                duration: 28,
                                                repeat: Infinity,
                                                ease: "linear",
                                            }}
                                            className="relative w-full h-full rounded-full border border-dashed border-blue-500/30 dark:border-sky-400/25"
                                        >
                                            <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.95)]" />
                                            <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-blue-500 dark:bg-sky-300 shadow-[0_0_12px_rgba(56,189,248,0.9)]" />
                                        </motion.div>
                                    </div>
                                </div>
                            )}

                            {/* Ambient Nebula Halo behind center frame */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute w-[80%] max-w-2xl h-[65%] rounded-full bg-gradient-to-tr from-blue-600/20 via-sky-500/15 to-cyan-400/20 dark:from-blue-600/30 dark:via-sky-500/20 dark:to-cyan-400/20 blur-[70px] z-0"
                            />

                            {/* Coverflow Planes */}
                            {clientReviews.map((review, idx) => {
                                const offset = getCircularOffset(idx, activeIndex, total);
                                const isActive = offset === 0;
                                const isVisibleSide = Math.abs(offset) === 1;
                                const slotNumber = String(idx + 1).padStart(2, "0");

                                if (!isActive && !isVisibleSide) return null;

                                if (isActive) {
                                    return (
                                        <motion.div
                                            key={review.id}
                                            layout={false}
                                            initial={
                                                shouldReduceMotion
                                                    ? { opacity: 0 }
                                                    : { opacity: 0, scale: 0.9, z: -120 }
                                            }
                                            animate={{
                                                opacity: 1,
                                                scale: 1,
                                                x: "0%",
                                                z: 0,
                                                rotateY: 0,
                                            }}
                                            transition={{
                                                type: "spring",
                                                stiffness: 180,
                                                damping: 24,
                                                mass: 0.85,
                                            }}
                                            className="relative z-20 w-full max-w-[680px] lg:max-w-[720px]"
                                        >
                                            <div
                                                ref={activeStageRef}
                                                onPointerMove={handlePointerMove}
                                                onPointerLeave={handlePointerLeave}
                                                className="[perspective:1300px]"
                                            >
                                                <motion.div
                                                    style={
                                                        shouldReduceMotion
                                                            ? undefined
                                                            : {
                                                                  rotateX,
                                                                  rotateY,
                                                                  transformStyle: "preserve-3d",
                                                              }
                                                    }
                                                    animate={
                                                        shouldReduceMotion
                                                            ? undefined
                                                            : { y: [0, -6, 0] }
                                                    }
                                                    transition={{
                                                        duration: 6,
                                                        repeat: Infinity,
                                                        ease: "easeInOut",
                                                    }}
                                                    className="relative will-change-transform group"
                                                >
                                                    {/* Floating Telemetry Strip Above Active Screenshot */}
                                                    <div className="flex items-center justify-between gap-3 px-1 pb-3 [transform:translateZ(24px)]">
                                                        <div className="flex items-center gap-2.5 min-w-0">
                                                            <span className="relative flex h-2 w-2 flex-shrink-0">
                                                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                                                                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
                                                            </span>
                                                            <span className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-blue-700 dark:text-sky-300 truncate">
                                                                {slotNumber} / {String(total).padStart(2, "0")} &bull; {review.platform}
                                                            </span>
                                                        </div>

                                                        <button
                                                            type="button"
                                                            onClick={() => setLightboxIndex(idx)}
                                                            className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-blue-600 dark:text-sky-300 hover:text-cyan-500 transition-colors flex-shrink-0"
                                                        >
                                                            <Maximize2 size={12} />
                                                            Zoom
                                                        </button>
                                                    </div>

                                                    {/* Frameless Floating Screenshot Viewport (Zero Card Chrome) */}
                                                    <button
                                                        type="button"
                                                        onClick={() => setLightboxIndex(idx)}
                                                        aria-label={`Inspect ${review.clientLabel} in full screen`}
                                                        className="relative block w-full aspect-[16/10] sm:aspect-[16/9.6] overflow-hidden rounded-xl sm:rounded-2xl bg-[#f0f6ff] dark:bg-[#040c21] ring-1 ring-blue-500/35 dark:ring-sky-400/30 shadow-[0_32px_80px_-20px_rgba(37,99,235,0.42)] dark:shadow-[0_35px_95px_-18px_rgba(2,6,23,0.95),0_0_55px_-18px_rgba(56,189,248,0.38)] cursor-zoom-in text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                                                    >
                                                        {review.imageUrl ? (
                                                            <Image
                                                                src={review.imageUrl}
                                                                alt={review.alt}
                                                                fill
                                                                sizes="(max-width: 768px) 100vw, 720px"
                                                                className="object-contain p-2 sm:p-3 transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                                                                priority={idx === 0}
                                                            />
                                                        ) : (
                                                            <ReviewPlaceholder
                                                                review={review}
                                                                slotNumber={slotNumber}
                                                            />
                                                        )}

                                                        {/* Specular 3D Light Sheen */}
                                                        {!shouldReduceMotion && (
                                                            <motion.div
                                                                aria-hidden="true"
                                                                style={{
                                                                    background: glareBackground,
                                                                    opacity: smoothGlareOpacity,
                                                                }}
                                                                className="pointer-events-none absolute inset-0 z-10"
                                                            />
                                                        )}

                                                        {/* Floating Zoom Pill on Hover */}
                                                        {review.imageUrl && (
                                                            <span className="pointer-events-none absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-20 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#020617]/75 border border-sky-400/35 text-sky-100 text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] backdrop-blur-md opacity-85 group-hover:opacity-100 transition-opacity [transform:translateZ(30px)]">
                                                                <Maximize2 size={11} className="text-cyan-300" />
                                                                Full View
                                                            </span>
                                                        )}
                                                    </button>

                                                    {/* Glowing Cosmic Ground Horizon Line */}
                                                    <div
                                                        aria-hidden="true"
                                                        className="pointer-events-none mx-auto mt-5 h-[1px] w-4/5 bg-gradient-to-r from-transparent via-blue-500/65 dark:via-sky-400/75 to-transparent shadow-[0_0_22px_rgba(56,189,248,0.85)]"
                                                    />
                                                </motion.div>
                                            </div>
                                        </motion.div>
                                    );
                                }

                                // Side Orbiting 3D Preview Planes (Desktop/Tablet Only)
                                const isRight = offset > 0;
                                return (
                                    <motion.button
                                        key={review.id}
                                        type="button"
                                        onClick={() => setActiveIndex(idx)}
                                        aria-label={`View ${review.clientLabel}`}
                                        initial={false}
                                        animate={
                                            shouldReduceMotion
                                                ? { opacity: 0.35 }
                                                : {
                                                      opacity: 0.42,
                                                      scale: 0.72,
                                                      x: isRight ? "62%" : "-62%",
                                                      z: -240,
                                                      rotateY: isRight ? -28 : 28,
                                                  }
                                        }
                                        whileHover={
                                            shouldReduceMotion
                                                ? { opacity: 0.65 }
                                                : {
                                                      opacity: 0.78,
                                                      scale: 0.76,
                                                      rotateY: isRight ? -20 : 20,
                                                  }
                                        }
                                        transition={{
                                            type: "spring",
                                            stiffness: 170,
                                            damping: 26,
                                        }}
                                        className="hidden lg:block absolute z-10 w-full max-w-[500px] aspect-[16/9.6] overflow-hidden rounded-2xl bg-[#f0f6ff] dark:bg-[#040c21] ring-1 ring-blue-500/25 dark:ring-sky-400/20 shadow-[0_24px_60px_-20px_rgba(2,6,23,0.65)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                                    >
                                        {review.imageUrl ? (
                                            <Image
                                                src={review.imageUrl}
                                                alt={review.alt}
                                                fill
                                                sizes="420px"
                                                className="object-contain p-2"
                                            />
                                        ) : (
                                            <ReviewPlaceholder
                                                review={review}
                                                slotNumber={slotNumber}
                                                compact
                                            />
                                        )}
                                        <span
                                            aria-hidden="true"
                                            className="pointer-events-none absolute inset-0 bg-[#020617]/20 dark:bg-[#020617]/40"
                                        />
                                    </motion.button>
                                );
                            })}
                        </div>

                        {/* Open Active Review Caption & Controls Strip (Zero Cards) */}
                        <div className="mt-8 sm:mt-10 pt-6 border-t border-blue-500/15 dark:border-sky-400/15 flex flex-col md:flex-row items-center justify-between gap-6">
                            {/* Active Review Metadata */}
                            <div className="text-center md:text-left space-y-1.5 min-w-0">
                                <div className="flex items-center justify-center md:justify-start gap-2">
                                    <div className="flex items-center gap-0.5" aria-label={`${activeReview.rating} out of 5 stars`}>
                                        {Array.from({ length: activeReview.rating }).map((_, i) => (
                                            <Star
                                                key={i}
                                                size={13}
                                                className="fill-sky-500 text-sky-500 dark:fill-cyan-300 dark:text-cyan-300"
                                            />
                                        ))}
                                    </div>
                                    <span className="text-[10px] font-mono font-bold uppercase tracking-[0.22em] text-blue-600 dark:text-cyan-300">
                                        {activeReview.platform}
                                    </span>
                                </div>
                                <h3 className="text-lg sm:text-xl font-black tracking-tight text-slate-900 dark:text-white">
                                    {activeReview.clientLabel}{" "}
                                    <span className="text-blue-500/40 font-normal">&mdash;</span>{" "}
                                    <span className="text-slate-600 dark:text-sky-200/80 font-bold text-sm sm:text-base">
                                        {activeReview.projectType}
                                    </span>
                                </h3>
                            </div>

                            {/* Orbital Navigation Controls & Progress Pills */}
                            <div className="flex items-center gap-4">
                                <motion.button
                                    type="button"
                                    whileHover={shouldReduceMotion ? undefined : { scale: 1.08 }}
                                    whileTap={{ scale: 0.94 }}
                                    onClick={handlePrev}
                                    aria-label="Previous client review"
                                    className="w-11 h-11 rounded-full border border-blue-500/30 dark:border-sky-400/30 flex items-center justify-center text-blue-600 dark:text-sky-300 hover:bg-gradient-to-r hover:from-blue-600 hover:to-cyan-500 hover:text-white hover:border-transparent transition-all shadow-sm"
                                >
                                    <ChevronLeft size={18} />
                                </motion.button>

                                <div className="flex items-center gap-2" role="tablist" aria-label="Select client review">
                                    {clientReviews.map((review, idx) => {
                                        const isCurrent = idx === activeIndex;
                                        return (
                                            <button
                                                key={review.id}
                                                type="button"
                                                role="tab"
                                                aria-selected={isCurrent}
                                                aria-label={`Show ${review.clientLabel}`}
                                                onClick={() => setActiveIndex(idx)}
                                                className={`h-2 rounded-full transition-all duration-300 ${
                                                    isCurrent
                                                        ? "w-8 bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-400 shadow-[0_0_12px_rgba(56,189,248,0.8)]"
                                                        : "w-2 bg-blue-500/25 dark:bg-sky-400/25 hover:bg-blue-500/50 dark:hover:bg-sky-400/55"
                                                }`}
                                            />
                                        );
                                    })}
                                </div>

                                <motion.button
                                    type="button"
                                    whileHover={shouldReduceMotion ? undefined : { scale: 1.08 }}
                                    whileTap={{ scale: 0.94 }}
                                    onClick={handleNext}
                                    aria-label="Next client review"
                                    className="w-11 h-11 rounded-full border border-blue-500/30 dark:border-sky-400/30 flex items-center justify-center text-blue-600 dark:text-sky-300 hover:bg-gradient-to-r hover:from-blue-600 hover:to-cyan-500 hover:text-white hover:border-transparent transition-all shadow-sm"
                                >
                                    <ChevronRight size={18} />
                                </motion.button>
                            </div>
                        </div>

                        {/* Open Thumbnail Strip for Instant Recruiter Scanning */}
                        {total > 1 && (
                            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5">
                                {clientReviews.map((review, idx) => {
                                    const isCurrent = idx === activeIndex;
                                    const slotNumber = String(idx + 1).padStart(2, "0");
                                    return (
                                        <button
                                            key={review.id}
                                            type="button"
                                            onClick={() => setActiveIndex(idx)}
                                            className={`group relative flex items-center gap-3 pb-3 text-left border-b transition-colors ${
                                                isCurrent
                                                    ? "border-blue-600 dark:border-cyan-300"
                                                    : "border-blue-500/15 dark:border-sky-400/15 hover:border-blue-500/45 dark:hover:border-sky-400/45"
                                            }`}
                                        >
                                            <span
                                                className={`text-xs font-mono font-bold tracking-[0.2em] transition-colors ${
                                                    isCurrent
                                                        ? "text-blue-600 dark:text-cyan-300"
                                                        : "text-slate-400 dark:text-sky-300/45 group-hover:text-blue-500 dark:group-hover:text-sky-300"
                                                }`}
                                            >
                                                {slotNumber}
                                            </span>
                                            <div className="min-w-0 flex-1">
                                                <p
                                                    className={`text-xs sm:text-sm font-black truncate transition-colors ${
                                                        isCurrent
                                                            ? "text-slate-900 dark:text-white"
                                                            : "text-slate-600 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white"
                                                    }`}
                                                >
                                                    {review.clientLabel}
                                                </p>
                                                <p className="text-[10px] font-semibold text-slate-500 dark:text-sky-200/60 truncate">
                                                    {review.projectType}
                                                </p>
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Fullscreen Review Screenshot Lightbox Modal */}
            <AnimatePresence>
                {lightboxIndex !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        onClick={() => setLightboxIndex(null)}
                        role="dialog"
                        aria-modal="true"
                        aria-label={`${clientReviews[lightboxIndex].clientLabel} preview`}
                        className="fixed inset-0 z-[110] flex flex-col items-center justify-center p-4 sm:p-8 bg-[#020617]/92 backdrop-blur-xl"
                    >
                        <div
                            onClick={(e) => e.stopPropagation()}
                            className="relative w-full max-w-5xl flex flex-col items-center gap-5"
                        >
                            {/* Modal Top Bar */}
                            <div className="w-full flex items-center justify-between gap-4">
                                <div className="min-w-0">
                                    <p className="text-[10px] font-mono font-bold uppercase tracking-[0.26em] text-cyan-300">
                                        {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                                        {String(total).padStart(2, "0")} &bull;{" "}
                                        {clientReviews[lightboxIndex].platform}
                                    </p>
                                    <h3 className="text-base sm:text-xl font-black text-white truncate">
                                        {clientReviews[lightboxIndex].clientLabel} &mdash;{" "}
                                        <span className="text-sky-200/80 font-bold text-sm sm:text-base">
                                            {clientReviews[lightboxIndex].projectType}
                                        </span>
                                    </h3>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setLightboxIndex(null)}
                                    aria-label="Close review preview"
                                    className="w-10 h-10 rounded-full border border-sky-400/35 bg-blue-950/60 text-white hover:bg-blue-600 transition-colors flex items-center justify-center flex-shrink-0"
                                >
                                    <X size={18} />
                                </button>
                            </div>

                            {/* Modal Screenshot Stage */}
                            <motion.div
                                key={clientReviews[lightboxIndex].id}
                                initial={{ opacity: 0, scale: 0.96 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.96 }}
                                transition={{ duration: 0.25 }}
                                className="relative w-full h-[64vh] sm:h-[72vh] rounded-2xl overflow-hidden ring-1 ring-sky-400/30 bg-[#040c21] shadow-[0_30px_90px_-15px_rgba(0,0,0,0.9)]"
                            >
                                {clientReviews[lightboxIndex].imageUrl ? (
                                    <Image
                                        src={clientReviews[lightboxIndex].imageUrl}
                                        alt={clientReviews[lightboxIndex].alt}
                                        fill
                                        sizes="95vw"
                                        className="object-contain p-3 sm:p-5"
                                    />
                                ) : (
                                    <ReviewPlaceholder
                                        review={clientReviews[lightboxIndex]}
                                        slotNumber={String(lightboxIndex + 1).padStart(2, "0")}
                                    />
                                )}
                            </motion.div>

                            {/* Modal Prev/Next Controls */}
                            {total > 1 && (
                                <div className="flex items-center gap-4">
                                    <button
                                        type="button"
                                        onClick={handleLightboxPrev}
                                        aria-label="Previous review screenshot"
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-sky-400/35 bg-blue-950/50 text-sky-100 hover:bg-blue-600 hover:text-white text-xs font-black uppercase tracking-widest transition-colors"
                                    >
                                        <ChevronLeft size={16} /> Prev
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleLightboxNext}
                                        aria-label="Next review screenshot"
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-sky-400/35 bg-blue-950/50 text-sky-100 hover:bg-blue-600 hover:text-white text-xs font-black uppercase tracking-widest transition-colors"
                                    >
                                        Next <ChevronRight size={16} />
                                    </button>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
