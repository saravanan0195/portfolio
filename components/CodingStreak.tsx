"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

export default function CodingStreak() {
    const [selectedImg, setSelectedImg] = useState<{ src: string; alt: string } | null>(null);

    return (
        <section id="coding-streak" className="relative w-full py-24 px-4 md:px-8 bg-[#0a0a0a] overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[20%] left-[-10%] w-[40%] h-[40%] bg-orange-500/5 blur-[120px] rounded-full" />
                <div className="absolute bottom-[20%] right-[-10%] w-[40%] h-[40%] bg-blue-500/5 blur-[120px] rounded-full" />
            </div>

            <div className="max-w-[1400px] mx-auto relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-center mb-20 space-y-4"
                >
                    <motion.span
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="inline-block px-4 py-1 text-xs font-bold tracking-[0.2em] text-gray-400 uppercase bg-white/5 rounded-full border border-white/10"
                    >
                        Consistency & Practice
                    </motion.span>
                    <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
                        Coding <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-white to-blue-400">Streak</span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
                        Tracking my daily problem-solving and open-source contributions.
                    </p>
                </motion.div>

                {/* Two-Column Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16">
                    {/* LeetCode Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        whileHover={{ y: -10 }}
                        onClick={() => setSelectedImg({ src: "/leetcode-streak.png", alt: "LeetCode Streak" })}
                        className="group relative flex flex-col bg-white/[0.03] backdrop-blur-md rounded-3xl overflow-hidden border border-white/10 hover:border-orange-500/30 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(249,115,22,0.1)] cursor-pointer"
                    >
                        {/* Header */}
                        <div className="p-8 pb-4 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <motion.div
                                    initial={{ x: -20, opacity: 0 }}
                                    whileInView={{ x: 0, opacity: 1 }}
                                    transition={{ duration: 0.5, delay: 0.5 }}
                                    className="w-12 h-12 rounded-2xl bg-orange-500/10 flex items-center justify-center text-orange-500 border border-orange-500/20 shadow-[0_0_15px_rgba(249,115,22,0.1)]"
                                >
                                    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                                        <path d="M13.483 0a1.374 1.374 0 0 0-.961.414l-4.377 4.517h-.001L5.013 8.12a1.374 1.374 0 0 0-.102 1.848l.006.007 2.13 2.303a.47.47 0 0 1 .003.64l-2.13 2.303-.006.007a1.374 1.374 0 0 0 .102 1.848l3.131 3.19a1.374 1.374 0 0 0 1.884.092l.007-.006 4.341-4.218a.47.47 0 0 1 .656.012l4.341 4.206a1.374 1.374 0 0 0 1.884-.092l.007-.006 3.131-3.19a1.374 1.374 0 0 0 .102-1.848l-.006-.007-2.13-2.303a.47.47 0 0 1-.002-.639l2.13-2.303.006-.007a1.374 1.374 0 0 0-.102-1.848L20.41 5.021a1.373 1.373 0 0 0-1.884-.092l-.006.006-4.341 4.218a.47.47 0 0 1-.656-.012L9.182 5.035a1.374 1.374 0 0 0-1.884.092l-.007.006L3.131 8.221a1.374 1.374 0 0 0-.102 1.848l.006.007 2.13 2.303a.47.47 0 0 1 .002.639l-2.13 2.303-.006.007a1.374 1.374 0 0 0 .102 1.848l3.131 3.19a1.374 1.374 0 0 0 1.884.092l.007-.006 4.341-4.218a.47.47 0 0 1 .656.012l4.341 4.206a1.374 1.374 0 0 0 1.884-.092l.007-.006 3.131-3.19a1.374 1.374 0 0 0 .102-1.848l-.006-.007-2.13-2.303a.47.47 0 0 1-.002-.639l2.13-2.303.006-.007a1.374 1.374 0 0 0-.102-1.848l-3.131-3.19a1.374 1.374 0 0 0-1.884-.092l-.007.006-4.341 4.218a.47.47 0 0 1-.656-.012l-4.341-4.206a1.374 1.374 0 0 0-1.884.092l-.007.006-3.131 3.19a1.374 1.374 0 0 0-.102 1.848l.006.007 2.13 2.303a.47.47 0 0 1 .002.639l-2.13 2.303-.006.007a1.374 1.374 0 0 0 .102 1.848l3.131 3.19a1.374 1.374 0 0 0 1.884.092l.007-.006 4.342-4.218a.47.47 0 0 1 .656.012l4.341 4.206a1.374 1.374 0 0 0 1.884-.092l.007-.006 3.131-3.19a1.374 1.374 0 0 0 .102-1.848l-.006-.007-2.13-2.303a.47.47 0 0 1-.002-.639l2.13-2.303.006-.007a1.374 1.374 0 0 0-.102-1.848L20.41 5.021a1.373 1.373 0 0 0-1.884-.092l-.006.006-4.341 4.218a.47.47 0 0 1-.656-.012L13.483 0z" />
                                    </svg>
                                </motion.div>
                                <motion.h3
                                    initial={{ x: -20, opacity: 0 }}
                                    whileInView={{ x: 0, opacity: 1 }}
                                    transition={{ duration: 0.5, delay: 0.6 }}
                                    className="text-2xl font-black text-white uppercase tracking-tight"
                                >
                                    LeetCode
                                </motion.h3>
                            </div>
                            <div className="flex gap-1">
                                <div className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
                                <div className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse delay-75" />
                                <div className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse delay-150" />
                            </div>
                        </div>

                        {/* Image Container */}
                        <div className="p-8 pt-0">
                            <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/5 bg-black/40 shadow-inner group-hover:border-orange-500/20 transition-all duration-500">
                                <Image
                                    src="/leetcode-streak.png"
                                    alt="LeetCode Streak"
                                    fill
                                    className="object-contain p-4 transition-transform duration-700 group-hover:scale-[1.03]"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                            </div>
                            <div className="mt-8 grid grid-cols-2 gap-4">
                                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 text-center">
                                    <span className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Max Streak</span>
                                    <span className="text-2xl font-black text-orange-400">53 Days</span>
                                </div>
                                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 text-center">
                                    <span className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Solved</span>
                                    <span className="text-2xl font-black text-white">199+</span>
                                </div>
                            </div>
                        </div>

                        {/* Accent Bar */}
                        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-30" />
                    </motion.div>

                    {/* GitHub Card */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        whileHover={{ y: -10 }}
                        onClick={() => setSelectedImg({ src: "/github-streak.png", alt: "GitHub Streak" })}
                        className="group relative flex flex-col bg-white/[0.03] backdrop-blur-md rounded-3xl overflow-hidden border border-white/10 hover:border-blue-500/30 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(59,130,246,0.1)] cursor-pointer"
                    >
                        {/* Header */}
                        <div className="p-8 pb-4 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <motion.div
                                    initial={{ x: 20, opacity: 0 }}
                                    whileInView={{ x: 0, opacity: 1 }}
                                    transition={{ duration: 0.5, delay: 0.5 }}
                                    className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400 border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.1)]"
                                >
                                    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                    </svg>
                                </motion.div>
                                <motion.h3
                                    initial={{ x: 20, opacity: 0 }}
                                    whileInView={{ x: 0, opacity: 1 }}
                                    transition={{ duration: 0.5, delay: 0.6 }}
                                    className="text-2xl font-black text-white uppercase tracking-tight"
                                >
                                    GitHub
                                </motion.h3>
                            </div>
                            <div className="flex gap-1">
                                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse delay-75" />
                                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse delay-150" />
                            </div>
                        </div>

                        {/* Image Container */}
                        <div className="p-8 pt-0">
                            <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/5 bg-black/40 shadow-inner group-hover:border-blue-500/20 transition-all duration-500">
                                <Image
                                    src="/github-streak.png"
                                    alt="GitHub Streak"
                                    fill
                                    className="object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                            </div>
                            <div className="mt-8 grid grid-cols-2 gap-4">
                                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 text-center">
                                    <span className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Contributions</span>
                                    <span className="text-2xl font-black text-blue-400">350+</span>
                                </div>
                                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 text-center">
                                    <span className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Repositories</span>
                                    <span className="text-2xl font-black text-white">7+</span>
                                </div>
                            </div>
                        </div>

                        {/* Accent Bar */}
                        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-30" />
                    </motion.div>
                </div>
            </div>

            {/* Lightbox Pop-up */}
            <AnimatePresence>
                {selectedImg && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedImg(null)}
                        className="fixed inset-0 z-[1000] flex items-center justify-center p-4 md:p-12 bg-black/95 backdrop-blur-sm cursor-zoom-out"
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            className="relative w-full max-w-6xl aspect-[16/10] rounded-3xl overflow-hidden bg-[#1a1a1a] shadow-2xl border border-white/10"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <Image
                                src={selectedImg.src}
                                alt={selectedImg.alt}
                                fill
                                className="object-contain p-4 md:p-8"
                            />

                            {/* Close Button */}
                            <button
                                onClick={() => setSelectedImg(null)}
                                className="absolute top-6 right-6 p-3 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors border border-white/10"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>

                            {/* Badge */}
                            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-white tracking-widest uppercase backdrop-blur-md">
                                {selectedImg.alt}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
