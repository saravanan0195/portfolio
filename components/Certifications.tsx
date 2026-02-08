"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Certificate {
    id: number;
    title: string;
    issuer: string;
    year: string;
    keywords: string;
    verifyUrl: string;
    bgGradient: string;
    image?: string;
    description?: string;
}

// Placeholder data for certifications
const certificates: Certificate[] = [
    {
        id: 1,
        title: "Complete Machine Learning & Data Science Program",
        issuer: "GeeksforGeeks",
        year: "2025",
        keywords: "ML, Data Science",
        verifyUrl: "https://www.geeksforgeeks.org/certificate/cf6c1ed1671e3948e18b8d22d22b0f38",
        bgGradient: "from-green-600 to-teal-500",
        image: "/gfg-machine-learning.png",
        description: "Completed the course on Complete Machine Learning & Data Science Program of duration 6 months",
    },
    {
        id: 2,
        title: "Full Stack Development",
        issuer: "Udacity",
        year: "2025",
        keywords: "Node.js, SQL",
        verifyUrl: "#",
        bgGradient: "from-purple-500 to-pink-500",
    },
    {
        id: 3,
        title: "AWS Certified Solutions Architect",
        issuer: "Amazon Web Services",
        year: "2023",
        keywords: "Cloud, Infrastructure",
        verifyUrl: "#",
        bgGradient: "from-orange-400 to-yellow-500",
    },
    {
        id: 4,
        title: "UI/UX Design Masterclass",
        issuer: "Google",
        year: "2022",
        keywords: "Design, Figma",
        verifyUrl: "#",
        bgGradient: "from-green-400 to-emerald-600",
    },
    {
        id: 5,
        title: "TypeScript Deep Dive",
        issuer: "Total TypeScript",
        year: "2024",
        keywords: "TypeScript, Types",
        verifyUrl: "#",
        bgGradient: "from-blue-600 to-indigo-600",
    },
    {
        id: 6,
        title: "Next.js & Performance",
        issuer: "Vercel",
        year: "2023",
        keywords: "Next.js, Web Vitals",
        verifyUrl: "#",
        bgGradient: "from-gray-700 to-gray-900",
    },
    {
        id: 7,
        title: "Cybersecurity Fundamentals",
        issuer: "IBM",
        year: "2022",
        keywords: "Security, Compliance",
        verifyUrl: "#",
        bgGradient: "from-red-500 to-rose-700",
    },
    {
        id: 8,
        title: "Agile Project Management",
        issuer: "Google",
        year: "2021",
        keywords: "Agile, Scrum",
        verifyUrl: "#",
        bgGradient: "from-teal-400 to-cyan-600",
    },
];

export default function Certifications() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Lock body scroll when modal is open
    useEffect(() => {
        if (isModalOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isModalOpen]);

    return (
        <section className="relative w-full py-24 px-4 md:px-8 bg-[#0a0a0a] overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[20%] right-[-5%] w-[35%] h-[35%] bg-emerald-600/10 blur-[100px] rounded-full" />
                <div className="absolute bottom-[10%] left-[-5%] w-[35%] h-[35%] bg-blue-600/10 blur-[100px] rounded-full" />
            </div>

            <div className="max-w-[1400px] mx-auto relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-20 space-y-4"
                >
                    <motion.span
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="inline-block px-4 py-1 text-xs font-bold tracking-[0.2em] text-emerald-400 uppercase bg-emerald-400/10 rounded-full border border-emerald-400/20"
                    >
                        Achievements
                    </motion.span>
                    <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
                        Licenses & <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-500">Certifications</span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
                        Validating expertise through industry-standard professional certifications and specialized training programs.
                    </p>
                </motion.div>

                {/* Featured Certificates Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                    {certificates.slice(0, 4).map((cert, index) => (
                        <motion.div
                            key={cert.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="group relative flex flex-col bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden hover:border-emerald-500/50 transition-all duration-500"
                        >
                            {/* Certificate Image/Logo Preview */}
                            <div className="relative h-52 w-full overflow-hidden bg-white/5 flex items-center justify-center p-6">
                                {cert.image ? (
                                    <img
                                        src={cert.image}
                                        alt={cert.title}
                                        className="w-full h-full object-contain filter drop-shadow-2xl transition-transform duration-700 group-hover:scale-110"
                                    />
                                ) : (
                                    <div className={`w-full h-full rounded-xl bg-gradient-to-br ${cert.bgGradient} opacity-40 group-hover:opacity-60 transition-opacity duration-500 flex items-center justify-center`}>
                                        <svg
                                            className="w-16 h-16 text-white/40"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={1}
                                                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                            />
                                        </svg>
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            </div>

                            {/* Content */}
                            <div className="p-6 flex-grow flex flex-col">
                                <h3 className="text-lg font-bold text-white mb-2 leading-tight group-hover:text-emerald-400 transition-colors">
                                    {cert.title}
                                </h3>
                                <p className="text-sm text-gray-400 font-medium mb-4">{cert.issuer}</p>

                                <div className="mt-auto pt-4 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider border-t border-white/5">
                                    <span className="text-gray-500">Issued {cert.year}</span>
                                    <span className="bg-emerald-500/10 text-emerald-400 px-2 py-1 rounded">
                                        {cert.keywords}
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* View All Button */}
                <div className="flex justify-center">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setIsModalOpen(true)}
                        className="group relative px-10 py-4 rounded-full bg-white text-black font-bold tracking-wide overflow-hidden transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]"
                    >
                        <span className="relative z-10 flex items-center gap-3">
                            View All Credentials
                            <svg
                                className="w-5 h-5 transition-transform group-hover:translate-x-1"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2.5}
                                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                                />
                            </svg>
                        </span>
                    </motion.button>
                </div>
            </div>

            {/* Full Screen Overlay / Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[200] flex items-center justify-center p-0 md:p-8 bg-black/95 backdrop-blur-md"
                        onClick={() => setIsModalOpen(false)}
                    >
                        {/* Modal Content */}
                        <motion.div
                            initial={{ y: 50, opacity: 0, scale: 0.95 }}
                            animate={{ y: 0, opacity: 1, scale: 1 }}
                            exit={{ y: 50, opacity: 0, scale: 0.95 }}
                            transition={{ type: "spring", damping: 30, stiffness: 300 }}
                            className="relative w-full max-w-5xl h-full md:h-auto md:max-h-[85vh] bg-[#0a0a0a] border-0 md:border border-white/10 md:rounded-3xl shadow-2xl overflow-hidden flex flex-col"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between p-6 md:p-8 border-b border-white/5 bg-[#0a0a0a]/80 backdrop-blur-md z-10 sticky top-0">
                                <div>
                                    <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">Professional Credentials</h2>
                                    <p className="text-sm md:text-base text-gray-400 mt-1">A collection of my certifications and achievements</p>
                                </div>
                                <button
                                    onClick={() => setIsModalOpen(false)}
                                    className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition-all text-gray-400 hover:text-white"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>

                            {/* Scrollable List */}
                            <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-4 custom-scrollbar">
                                {certificates.map((cert, idx) => (
                                    <motion.div
                                        key={cert.id}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.05 * idx }}
                                        className="group relative flex flex-col md:flex-row items-center gap-6 p-5 md:p-6 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-emerald-500/30 hover:bg-white/[0.06] transition-all duration-300"
                                    >
                                        {/* Column 1: Image */}
                                        <div className="flex-shrink-0 w-full md:w-48 h-32 rounded-xl overflow-hidden bg-white/5 border border-white/10 flex items-center justify-center p-4 group-hover:bg-white/10 transition-colors">
                                            {cert.image ? (
                                                <img src={cert.image} alt={cert.title} className="w-full h-full object-contain filter drop-shadow-lg" />
                                            ) : (
                                                <div className={`w-full h-full bg-gradient-to-br ${cert.bgGradient} opacity-30 relative rounded-lg`}>
                                                    <div className="absolute inset-0 flex items-center justify-center">
                                                        <span className="text-white/40 text-xs font-black uppercase tracking-widest">Verify</span>
                                                    </div>
                                                </div>
                                            )}
                                        </div>

                                        {/* Column 2: Info */}
                                        <div className="flex-1 min-w-0 text-center md:text-left">
                                            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-2">
                                                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-400 uppercase tracking-wider">{cert.issuer}</span>
                                                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">/ {cert.year}</span>
                                            </div>
                                            <h3 className="text-xl md:text-2xl font-bold text-white mb-2 leading-tight">{cert.title}</h3>
                                            {cert.description && (
                                                <p className="text-sm text-gray-400 max-w-2xl line-clamp-2 md:line-clamp-none">
                                                    {cert.description}
                                                </p>
                                            )}
                                        </div>

                                        {/* Column 3: Action */}
                                        <div className="w-full md:w-auto">
                                            <a
                                                href={cert.verifyUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-black bg-white hover:bg-emerald-400 transition-all duration-300 transform md:active:scale-95 shadow-xl"
                                            >
                                                <span>Verify</span>
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                                </svg>
                                            </a>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Footer */}
                            <div className="p-6 md:p-8 border-t border-white/5 bg-[#0a0a0a]/80 backdrop-blur-md flex items-center justify-between">
                                <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                                    {certificates.length} Total Credentials
                                </span>
                                <div className="hidden md:flex gap-1">
                                    <div className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
                                    <div className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse delay-75" />
                                    <div className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse delay-150" />
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
