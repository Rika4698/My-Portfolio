"use client";

import React, { useRef } from "react";
import {
    motion,
    useMotionTemplate,
    useMotionValue,
    useReducedMotion,
    useSpring,
} from "framer-motion";

interface GlowCardProps {
    children: React.ReactNode;
    className?: string;
    containerClassName?: string;
    glowColor?: string;
    onClick?: () => void;
}

/**
 * Flat card with a soft cursor-following spotlight and a gentle hover lift.
 * No rotation or perspective, the card always stays flat and readable.
 */
export function GlowCard({
    children,
    className = "",
    containerClassName = "",
    glowColor = "rgba(37, 99, 235, 0.18)",
    onClick,
}: GlowCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    const shouldReduceMotion = useReducedMotion();

    const glowX = useMotionValue(50);
    const glowY = useMotionValue(50);
    const rawOpacity = useMotionValue(0);
    const glowOpacity = useSpring(rawOpacity, { stiffness: 200, damping: 28 });

    const glowBackground = useMotionTemplate`radial-gradient(460px circle at ${glowX}% ${glowY}%, ${glowColor}, transparent 70%)`;

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (shouldReduceMotion || e.pointerType === "touch" || !cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        glowX.set(((e.clientX - rect.left) / rect.width) * 100);
        glowY.set(((e.clientY - rect.top) / rect.height) * 100);
        rawOpacity.set(1);
    };

    return (
        <div
            className={containerClassName}
            onPointerMove={handlePointerMove}
            onPointerLeave={() => rawOpacity.set(0)}
        >
            <motion.div
                ref={cardRef}
                onClick={onClick}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.25 }}
                className={`relative ${className}`}
            >
                {!shouldReduceMotion && (
                    <motion.div
                        aria-hidden="true"
                        style={{ background: glowBackground, opacity: glowOpacity }}
                        className="pointer-events-none absolute inset-0 z-20 rounded-[inherit]"
                    />
                )}
                {children}
            </motion.div>
        </div>
    );
}
