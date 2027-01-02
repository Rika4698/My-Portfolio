"use client";

import React from "react";

const DEEP_STARS = [
    { top: "6%", left: "12%", size: 2, delay: "0s", duration: "4.2s" },
    { top: "14%", left: "78%", size: 2, delay: "1.1s", duration: "3.8s" },
    { top: "22%", left: "34%", size: 1.5, delay: "0.4s", duration: "5.1s" },
    { top: "28%", left: "89%", size: 2.5, delay: "2.2s", duration: "4.6s" },
    { top: "37%", left: "7%", size: 1.5, delay: "1.7s", duration: "5.4s" },
    { top: "44%", left: "63%", size: 2, delay: "0.8s", duration: "3.9s" },
    { top: "53%", left: "21%", size: 2, delay: "2.6s", duration: "4.8s" },
    { top: "61%", left: "82%", size: 1.5, delay: "0.2s", duration: "4.4s" },
    { top: "69%", left: "46%", size: 2.5, delay: "1.9s", duration: "5.2s" },
    { top: "77%", left: "14%", size: 2, delay: "3.1s", duration: "4.1s" },
    { top: "84%", left: "71%", size: 1.5, delay: "1.3s", duration: "5.0s" },
    { top: "91%", left: "38%", size: 2, delay: "0.6s", duration: "4.5s" },
    { top: "9%", left: "51%", size: 1.5, delay: "2.4s", duration: "3.7s" },
    { top: "32%", left: "49%", size: 1, delay: "1.5s", duration: "5.6s" },
    { top: "48%", left: "93%", size: 2, delay: "2.9s", duration: "4.3s" },
    { top: "73%", left: "90%", size: 1.5, delay: "0.9s", duration: "4.9s" },
    { top: "18%", left: "6%", size: 1.5, delay: "3.4s", duration: "4.7s" },
    { top: "86%", left: "55%", size: 2, delay: "1.8s", duration: "3.6s" },
];

/**
 * Lightweight, GPU-accelerated global deep-space blue backdrop.
 * Zero canvas loops or scroll jank — pure CSS radial nebulae, subtle twinkling stars,
 * and an occasional delicate shooting-star streak in dark mode.
 */
export function SpaceBackdrop() {
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
        >
            {/* Subtle Nebula Horizon Wash */}
            <div className="space-nebula-layer absolute inset-0" />

            {/* Procedural Micro-Starfield Layer (Pure CSS Dots) */}
            <div className="space-starfield absolute inset-0 opacity-20 dark:opacity-55" />

            {/* Drifting Secondary Star Layer */}
            <div className="space-starfield-lg absolute inset-0 opacity-10 dark:opacity-35" />

            {/* Twinkling Hero Accent Stars */}
            <div className="absolute inset-0 hidden dark:block">
                {DEEP_STARS.map((star, idx) => (
                    <span
                        key={idx}
                        className="space-twinkle absolute rounded-full bg-sky-100 shadow-[0_0_8px_rgba(56,189,248,0.85)]"
                        style={{
                            top: star.top,
                            left: star.left,
                            width: `${star.size}px`,
                            height: `${star.size}px`,
                            animationDelay: star.delay,
                            animationDuration: star.duration,
                        }}
                    />
                ))}

                {/* Delicate Occasional Shooting Stars */}
                <span className="space-shooting-star space-shooting-star-1" />
                <span className="space-shooting-star space-shooting-star-2" />
            </div>

            {/* Subtle Orbital Horizon Vignette */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_50%_0%,rgba(37,99,235,0.08),transparent_70%)] dark:bg-[radial-gradient(ellipse_80%_55%_at_50%_0%,rgba(37,99,235,0.16),transparent_70%)]" />
        </div>
    );
}
