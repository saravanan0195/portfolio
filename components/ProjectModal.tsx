"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";

// Types matching the updated Projects data structure
export interface ProjectData {
    title: string;
    category: string;
    domain: string;
    description: string;
    tools: string[];
    image: string;
    link: string;
    github: string;
    // Extended properties for the modal
    longDescription?: string;
    problemStatement?: string;
    solution?: string;
    goals?: string;
    keyFeatures?: string[];
    learnings?: string[];
    videoId?: string;
    powerBiEmbedUrl?: string; // For the live embed
    gallery?: string[];
    linkedinLink?: string;
}

interface ProjectModalProps {
    project: ProjectData | null;
    onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // Lock body scroll when modal is open
    useEffect(() => {
        if (project) {
            document.body.style.overflow = "hidden";
            setCurrentImageIndex(0);
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [project]);

    if (!project) return null;

    const images = project.gallery && project.gallery.length > 0 ? project.gallery : [project.image];

    const nextImage = () => {
        setCurrentImageIndex((prev) => (prev + 1) % images.length);
    };

    const prevImage = () => {
        setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    return (
        <AnimatePresence>
            {project && (
                <div className="fixed inset-0 z-[200] flex items-center justify-center p-0 md:p-6 lg:p-12">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/90 backdrop-blur-xl transition-opacity"
                    />

                    {/* Modal Content */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 40 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 40 }}
                        transition={{ type: "spring", damping: 30, stiffness: 300 }}
                        className="relative w-full max-w-7xl h-full md:h-auto md:max-h-[90vh] bg-[#0a0a0a] border-0 md:border border-white/10 md:rounded-3xl shadow-[0_0_100px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between px-6 py-5 md:px-10 md:py-6 border-b border-white/5 bg-[#0a0a0a]/80 backdrop-blur-md z-20 sticky top-0">
                            <div className="flex items-center gap-4">
                                <div className="hidden md:flex w-10 h-10 rounded-xl bg-blue-500/10 items-center justify-center text-blue-400 border border-blue-500/20">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 16 4-4-4-4" /><path d="m6 8-4 4 4 4" /><path d="m14.5 4-5 16" /></svg>
                                </div>
                                <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                                    {project.title}
                                </h2>
                            </div>
                            <button
                                onClick={onClose}
                                className="p-3 bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white rounded-full transition-all active:scale-90"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M18 6L6 18M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        {/* Scrollable Body */}
                        <div className="flex-1 overflow-y-auto custom-scrollbar">
                            <div className="p-6 md:p-10 lg:p-12 space-y-16">

                                {/* --- HERO SECTION --- */}
                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
                                    {/* Left: Project Info */}
                                    <div className="lg:col-span-7 space-y-8 order-2 lg:order-1">
                                        <div className="flex flex-wrap gap-2">
                                            <span className="px-4 py-1.5 text-xs font-bold text-blue-400 bg-blue-500/10 border border-blue-500/20 rounded-full tracking-wider uppercase">
                                                {project.category}
                                            </span>
                                            <span className="px-4 py-1.5 text-xs font-bold text-purple-400 bg-purple-500/10 border border-purple-500/20 rounded-full tracking-wider uppercase">
                                                {project.domain}
                                            </span>
                                        </div>

                                        <div className="space-y-6">
                                            <h1 className="text-4xl md:text-5xl font-black text-white leading-tight">
                                                Case Study: <br />
                                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                                                    {project.title}
                                                </span>
                                            </h1>
                                            <p className="text-lg md:text-xl text-gray-400 leading-relaxed font-medium capitalize">
                                                {project.longDescription || project.description}
                                            </p>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-4">
                                            {project.problemStatement && (
                                                <div className="space-y-3 p-6 rounded-2xl bg-white/[0.02] border border-white/5">
                                                    <h4 className="text-xs font-black text-blue-400 uppercase tracking-widest">The Problem</h4>
                                                    <p className="text-sm text-gray-300 leading-relaxed">{project.problemStatement}</p>
                                                </div>
                                            )}
                                            {project.solution && (
                                                <div className="space-y-3 p-6 rounded-2xl bg-white/[0.02] border border-white/5">
                                                    <h4 className="text-xs font-black text-emerald-400 uppercase tracking-widest">The Solution</h4>
                                                    <p className="text-sm text-gray-300 leading-relaxed">{project.solution}</p>
                                                </div>
                                            )}
                                        </div>

                                        <div className="flex flex-wrap gap-4 pt-6">
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full text-sm font-black hover:bg-blue-400 transition-all shadow-xl active:scale-95"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                                </svg>
                                                Source Code
                                            </a>
                                            {project.linkedinLink && (
                                                <a
                                                    href={project.linkedinLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-3 px-8 py-4 bg-white/5 text-white border border-white/10 rounded-full text-sm font-black hover:bg-white/10 transition-all active:scale-95"
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                                                    </svg>
                                                    LinkedIn Discussion
                                                </a>
                                            )}
                                        </div>
                                    </div>

                                    {/* Right: Gallery Preview */}
                                    <div className="lg:col-span-5 order-1 lg:order-2">
                                        <div className="relative aspect-[4/3] bg-white/5 rounded-3xl overflow-hidden border border-white/10 shadow-2xl group">
                                            <Image
                                                src={images[currentImageIndex]}
                                                alt={`Project preview ${currentImageIndex + 1}`}
                                                fill
                                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                                            />

                                            {/* Navigation Arrows */}
                                            {images.length > 1 && (
                                                <div className="absolute inset-x-4 bottom-4 flex justify-between items-center pointer-events-none">
                                                    <button
                                                        onClick={(e) => { e.stopPropagation(); prevImage(); }}
                                                        className="pointer-events-auto p-3 bg-black/50 backdrop-blur-md text-white rounded-2xl hover:bg-black/70 transition-all border border-white/10 active:scale-90"
                                                    >
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
                                                    </button>
                                                    <div className="px-4 py-2 bg-black/50 backdrop-blur-md rounded-xl text-xs font-bold text-white border border-white/10 uppercase tracking-widest">
                                                        {currentImageIndex + 1} / {images.length}
                                                    </div>
                                                    <button
                                                        onClick={(e) => { e.stopPropagation(); nextImage(); }}
                                                        className="pointer-events-auto p-3 bg-black/50 backdrop-blur-md text-white rounded-2xl hover:bg-black/70 transition-all border border-white/10 active:scale-90"
                                                    >
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6 6-6" /></svg>
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* --- PROJECT DETAILS & STACK --- */}
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                                    <div className="space-y-8">
                                        <div className="flex items-center gap-3">
                                            <div className="w-1.5 h-6 bg-blue-500 rounded-full" />
                                            <h3 className="text-2xl font-bold text-white">Project Vision & Goals</h3>
                                        </div>
                                        <div className="space-y-6 text-gray-400">
                                            {project.goals && (
                                                <p className="text-lg leading-relaxed">{project.goals}</p>
                                            )}
                                            {project.keyFeatures && (
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                    {project.keyFeatures.map((feature, idx) => (
                                                        <div key={idx} className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/5">
                                                            <div className="mt-1 w-5 h-5 rounded-full bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                                                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-blue-400"><path d="M20 6 9 17l-5-5" /></svg>
                                                            </div>
                                                            <span className="text-sm font-medium text-gray-300">{feature}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="space-y-8">
                                        <div className="flex items-center gap-3">
                                            <div className="w-1.5 h-6 bg-purple-500 rounded-full" />
                                            <h3 className="text-2xl font-bold text-white">Tech Stack & Tools</h3>
                                        </div>
                                        <div className="flex flex-wrap gap-3">
                                            {project.tools.map((tool, idx) => (
                                                <div key={idx} className="px-6 py-3 rounded-2xl bg-white/[0.03] border border-white/5 text-gray-300 font-bold text-sm tracking-wide">
                                                    {tool}
                                                </div>
                                            ))}
                                        </div>
                                        {project.videoId && (
                                            <div className="relative aspect-video bg-black rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                                                <iframe
                                                    width="100%"
                                                    height="100%"
                                                    src={`https://www.youtube.com/embed/${project.videoId}`}
                                                    title="Project Video"
                                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                    allowFullScreen
                                                    className="absolute inset-0"
                                                />
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* --- LEARNINGS SECTION --- */}
                                {project.learnings && (
                                    <div className="relative p-8 md:p-12 rounded-[2rem] bg-gradient-to-br from-blue-600/10 to-purple-600/10 border border-white/10 overflow-hidden">
                                        <div className="absolute top-0 right-0 p-8 opacity-10">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg>
                                        </div>
                                        <h3 className="text-2xl md:text-3xl font-black text-white mb-8 relative z-10">Key Takeaways & Learnings</h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 relative z-10">
                                            {project.learnings.map((item, idx) => (
                                                <div key={idx} className="flex items-center gap-4 py-2 border-b border-white/5">
                                                    <span className="text-blue-400 font-black text-lg">0{idx + 1}.</span>
                                                    <span className="text-gray-300 font-medium">{item}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* --- LIVE EMBED SECTION --- */}
                                {project.powerBiEmbedUrl && (
                                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
                                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/5 pb-8">
                                            <div className="space-y-2">
                                                <div className="flex items-center gap-2 text-yellow-500">
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m21 16-4 4-4-4" /><path d="M17 20V4" /></svg>
                                                    <span className="text-xs font-black uppercase tracking-widest">Interactive Component</span>
                                                </div>
                                                <h3 className="text-3xl md:text-4xl font-black text-white">Live Dashboard</h3>
                                            </div>
                                            <div className="px-6 py-3 rounded-2xl bg-yellow-500/10 border border-yellow-500/20 text-yellow-200 text-sm font-bold flex items-center gap-3">
                                                <div className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />
                                                Fully Interactive Experience
                                            </div>
                                        </div>

                                        <div className="relative w-full aspect-[16/9] bg-white/5 rounded-[2rem] overflow-hidden border border-white/10 shadow-3xl">
                                            <iframe
                                                title={project.title}
                                                width="100%"
                                                height="100%"
                                                src={project.powerBiEmbedUrl}
                                                frameBorder="0"
                                                allowFullScreen={true}
                                                className="absolute inset-0"
                                            />
                                        </div>
                                        <p className="text-center text-sm font-bold text-gray-500 tracking-wide uppercase">
                                            Use filters, drill-downs, and slicers to explore the live dataset
                                        </p>
                                    </div>
                                )}

                            </div>
                        </div>

                        {/* Modal Footer */}
                        <div className="px-6 py-5 md:px-10 border-t border-white/5 bg-[#0a0a0a]/80 backdrop-blur-md flex flex-wrap items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                                <div className="flex -space-x-2">
                                    {[1, 2, 3].map(i => (
                                        <div key={i} className="w-8 h-8 rounded-full border-2 border-[#0a0a0a] bg-blue-500/20" />
                                    ))}
                                </div>
                                <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Collaborators & Peers</span>
                            </div>
                            <button
                                onClick={onClose}
                                className="px-8 py-3 bg-white/5 hover:bg-white text-gray-300 hover:text-black rounded-full text-xs font-black transition-all active:scale-95"
                            >
                                Close Portfolio Item
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
