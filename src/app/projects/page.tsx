"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { products as allProjects } from "@/lib/constants";

const categories = ["All", "Residential", "Commercial"];

export default function ProjectsPage() {
    const [filter, setFilter] = useState("All");

    const filteredProjects = allProjects
        .filter(p => (p as any).slug)
        .filter(project =>
            filter === "All" ? true : project.category === filter
        );

    return (
        <div className="bg-white min-h-screen font-sans">
            {/* Header */}
            <section className="relative py-24 md:py-32 overflow-hidden">
                <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] pointer-events-none" />
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={staggerContainer}
                        className="max-w-4xl mx-auto"
                    >
                        <motion.h1
                            variants={fadeInUp}
                            className="text-4xl md:text-7xl font-bold text-[#11117E] mb-6 tracking-tight"
                        >
                            Our <span className="text-[#C67905]">Building</span> Portfolio
                        </motion.h1>
                        <motion.p
                            variants={fadeInUp}
                            className="text-xl text-gray-600 leading-relaxed"
                        >
                            A testament to our engineering prowess and commitment to quality. <br className="hidden md:block" />
                            Explore our diverse range of successful project deliveries.
                        </motion.p>
                    </motion.div>
                </div>
            </section>

            <section className="py-12 container mx-auto px-4">
                {/* Filters */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-wrap justify-center gap-3 mb-16"
                >
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`px-8 py-3 rounded-2xl text-sm font-bold transition-all duration-300 ${filter === cat
                                ? "bg-[#11117E] text-white shadow-xl scale-105"
                                : "bg-gray-50 text-gray-400 hover:bg-gray-100 hover:text-[#11117E]"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </motion.div>

                {/* Grid */}
                <motion.div
                    layout
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-10"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project, idx) => (
                            <Link
                                key={project.title}
                                href={(project as any).slug ? `/projects/${(project as any).slug}` : project.link}
                                className="block"
                            >
                                <motion.div
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.4 }}
                                    whileHover={{ y: -10 }}
                                    className="group relative bg-white rounded-[2.5rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all border border-gray-50 h-full"
                                >
                                    <div className="relative aspect-[4/3] overflow-hidden">
                                        <Image
                                            src={project.thumbnail}
                                            alt={project.title}
                                            fill
                                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                        <div className="absolute top-6 left-6">
                                            <div className="bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-[#11117E] shadow-sm">
                                                {project.category || "Project"}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="p-8">
                                        <h3 className="text-2xl font-bold text-[#11117E] mb-2">{project.title}</h3>
                                        <p className="text-gray-500 text-sm leading-relaxed mb-6">
                                            High-end structural execution with focus on durability and aesthetics.
                                        </p>
                                        <div className="flex items-center justify-between mt-auto">
                                            <div className="flex items-center text-[#C67905] text-xs font-bold uppercase tracking-wider">
                                                <div className="w-2 h-2 bg-[#C67905] rounded-full mr-2" />
                                                View Project Details
                                            </div>
                                            <div className="h-10 w-10 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-[#11117E] transition-colors">
                                                <svg className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            </Link>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </section>

            {/* CTA */}
            <section className="py-24 border-t border-gray-50">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-4xl font-bold text-[#11117E] mb-6">Ready to start yours?</h2>
                    <p className="text-gray-500 mb-10">We bring the same level of precision to every square foot we build.</p>
                    <button className="bg-[#11117E] text-white px-12 py-5 rounded-2xl font-bold hover:bg-[#C67905] transition-all shadow-xl">
                        Consult Our Engineers
                    </button>
                </div>
            </section>
        </div>
    );
}
