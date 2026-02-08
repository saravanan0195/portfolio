"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import ProjectModal, { ProjectData } from "./ProjectModal";

const projects: ProjectData[] = [
    {
        title: "Business Insights 360",
        domain: "IT Hardware",
        category: "Business Intelligence",
        description: "Comprehensive Power BI solution tracking sales with interactive insights.",
        tools: ["Power BI", "SQL", "Excel"],
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
        link: "#",
        github: "#",
        // Detailed Modal Data
        longDescription: "The company suffered from a lack of actionable insights due to static Excel reports. This project involved migrating legacy reporting systems to a robust Power BI solution, enabling real-time decision making across sales, marketing, and finance departments.",
        problemStatement: "The business faced significant challenges with data consolidation, relying on manual Excel files that were prone to errors and could not handle the growing dataset of over 1.8M records. Leadership lacked visibility into key performance metrics.",
        solution: "Designed and developed a centralized Power BI dashboard 'Business Insights 360' that automates data ingestion from SQL Server and Excel flat files. The solution provides a holistic view of business performance with interactive drill-downs.",
        goals: "The primary goal was to create a single source of truth for the organization, reducing report generation time by 90% and empowering stakeholders with self-service analytics capabilities.",
        keyFeatures: [
            "Robust Data Model: Star schema design with optimized relationships.",
            "User-Friendly Design: Intuitive navigation and consistent layout.",
            "Interactive Drillable Insights: seamless value-driver analysis."
        ],
        learnings: [
            "Power Query (Basic & Advanced) - ETL transformations",
            "Basic and complex DAX formulas (Time Intelligence, CALCULATE)",
            "Data modeling (10+ tables, Star Schema)",
            "Choosing the right visuals & formatting for storytelling",
            "Dashboard design principles (Contrast, Spacing, Consistency)",
            "Using bookmarks for toggle views",
            "Deploying in Power BI Service and RLS configuration",
            "Stakeholder feedback implementation iteration",
            "Sales, Marketing, Finance & Supply Chain metrics calculation"
        ],
        videoId: "dQw4w9WgXcQ",
        powerBiEmbedUrl: "https://app.powerbi.com/view?r=eyJrIjoiY2MzNzY0ODctMFlkMi00YzFhLWI5NTYtZDI0Y2I1Yzc4YzRiIiwidCI6IjYyN2JksWItODRlMS00N2VhLTg5OTAtZDI5OTVjZmEwM2M4In0%3D",
        gallery: [
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1551434678-e076c223602b?q=80&w=2070&auto=format&fit=crop"
        ]
    },
    {
        title: "Customer Churn Prediction",
        domain: "Predictive Modeling",
        category: "Data Science",
        description: "ML model identifying at-risk customers with 85% accuracy.",
        tools: ["Python", "SkLearn", "SQL"],
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
        link: "#",
        github: "#",
        longDescription: "Analyzing customer behavior patterns to predict potential churn events.",
        keyFeatures: ["Random Forest Classifier", "Feature Engineering Pipeline", "Flask API Deployment"],
    },
    {
        title: "Healthcare Resource Allocation",
        domain: "Operations Analysis",
        category: "Analytics",
        description: "Optimized hospital staff scheduling using historical admission data.",
        tools: ["SQL", "Tableau"],
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2028&auto=format&fit=crop",
        link: "#",
        github: "#",
        longDescription: "Using historical admission data to forecast peak hours and optimize staffing.",
    },
    {
        title: "Marketing ROI Tracker",
        domain: "Marketing Analytics",
        category: "Analytics",
        description: "Automated pipeline visualizing campaign effectiveness and budget.",
        tools: ["SQL", "GSheets"],
        image: "https://images.unsplash.com/photo-1551434678-e076c223602b?q=80&w=2070&auto=format&fit=crop",
        link: "#",
        github: "#",
        longDescription: "Tracking ad spend efficiency across multiple channels.",
    },
    {
        title: "Supply Chain Optimization",
        domain: "Logistics",
        category: "Analytics",
        description: "Dashboard reducing inventory holding costs by 15% via demand forecasting.",
        tools: ["Power BI", "Python"],
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
        link: "#",
        github: "#",
        longDescription: "End-to-end visibility of supply chain metrics.",
    },
    {
        title: "Financial Risk Engine",
        domain: "Fintech",
        category: "Data Science",
        description: "Real-time risk assessment engine for loan approval automation.",
        tools: ["Python", "Spark"],
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
        link: "#",
        github: "#",
        longDescription: "Automating credit risk assessment using alternative data sources.",
    }
];

const badgeColors: Record<string, string> = {
    "Power BI": "bg-yellow-500/20 text-yellow-300 border border-yellow-500/30",
    "Excel": "bg-green-500/20 text-green-300 border border-green-500/30",
    "Python": "bg-blue-500/20 text-blue-300 border border-blue-500/30",
    "SQL": "bg-purple-500/20 text-purple-300 border border-purple-500/30",
    "Tableau": "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30",
    "GSheets": "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",
    "Google Sheets": "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",
    "SkLearn": "bg-orange-500/20 text-orange-300 border border-orange-500/30",
    "Scikit-Learn": "bg-orange-500/20 text-orange-300 border border-orange-500/30",
    "Spark": "bg-red-500/20 text-red-300 border border-red-500/30",
};

export default function Projects() {
    const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);

    return (
        <section id="projects" className="relative w-full py-24 px-4 md:px-8 bg-[#0a0a0a]">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full" />
            </div>

            <div className="max-w-[1400px] mx-auto relative z-10">
                {/* Header */}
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
                        className="inline-block px-4 py-1 text-xs font-bold tracking-[0.2em] text-blue-400 uppercase bg-blue-400/10 rounded-full border border-blue-400/20"
                    >
                        Portfolio
                    </motion.span>
                    <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
                        Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Projects</span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
                        Solving complex business problems through data-driven insights and advanced analytics architectures.
                    </p>
                </motion.div>

                {/* Project Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            onClick={() => setSelectedProject(project)}
                            className="group relative flex flex-col bg-white/[0.03] backdrop-blur-md rounded-2xl overflow-hidden border border-white/10 hover:border-blue-500/50 cursor-pointer transition-all duration-500 hover:shadow-[0_20px_50px_rgba(59,130,246,0.15)]"
                        >
                            {/* Top Area: Image */}
                            <div className="relative w-full aspect-[16/10] overflow-hidden">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-60" />

                                {/* Hover Overlay */}
                                <div className="absolute inset-0 bg-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                                    <span className="px-6 py-2 bg-white text-black text-sm font-bold rounded-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                        View Case Study
                                    </span>
                                </div>
                            </div>

                            {/* Content Area */}
                            <div className="flex flex-col flex-grow p-6 md:p-7">
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tools.slice(0, 3).map((tool) => (
                                        <span
                                            key={tool}
                                            className={`px-3 py-1 text-[10px] font-bold rounded-md uppercase tracking-wider ${badgeColors[tool] || "bg-white/10 text-white/70 border border-white/10"}`}
                                        >
                                            {tool}
                                        </span>
                                    ))}
                                </div>

                                <div className="mb-4">
                                    <h3 className="text-xl md:text-2xl font-bold text-white leading-tight mb-2 group-hover:text-blue-400 transition-colors">
                                        {project.title}
                                    </h3>
                                    <p className="text-xs font-semibold text-blue-400/80 uppercase tracking-[0.1em]">
                                        {project.domain}
                                    </p>
                                </div>

                                <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow line-clamp-3">
                                    {project.description}
                                </p>

                                {/* Bottom Actions */}
                                <div className="mt-auto pt-5 border-t border-white/5 flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-all duration-300">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M5 12h14" />
                                                <path d="m12 5 7 7-7 7" />
                                            </svg>
                                        </div>
                                        <span className="text-sm font-bold text-gray-300 group-hover:text-white transition-colors">
                                            Case Study
                                        </span>
                                    </div>
                                    <div className="flex gap-3">
                                        {project.github !== "#" && (
                                            <div className="text-gray-500 hover:text-white transition-colors">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Decorative Corner */}
                            <div className="absolute top-0 right-0 w-16 h-16 pointer-events-none overflow-hidden">
                                <div className="absolute top-[-24px] right-[-24px] w-12 h-12 bg-blue-500 rotate-45 opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Project Modal */}
            <ProjectModal
                project={selectedProject}
                onClose={() => setSelectedProject(null)}
            />
        </section>
    );
}
