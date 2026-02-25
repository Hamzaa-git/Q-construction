"use client";

import { motion } from "framer-motion";
import { Users, Target, Shield, History } from "lucide-react";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function AboutPage() {
    return (
        <div className="bg-white min-h-screen font-sans">
            {/* Header */}
            <section className="relative py-24 md:py-32 overflow-hidden">
                <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] pointer-events-none" />
                <div className="container mx-auto px-4 relative z-10">
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={staggerContainer}
                        className="text-center max-w-4xl mx-auto"
                    >
                        <motion.h1
                            variants={fadeInUp}
                            className="text-4xl md:text-7xl font-bold text-[#11117E] mb-6 tracking-tight"
                        >
                            Our <span className="text-[#C67905]">Legacy</span> of <br /> Engineering Excellence
                        </motion.h1>
                        <motion.p
                            variants={fadeInUp}
                            className="text-xl text-gray-600 leading-relaxed"
                        >
                            Q Constructions has been building trust and shaping skylines for years.
                            We blend innovative engineering with timeless craftsmanship.
                        </motion.p>
                    </motion.div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-20 bg-gray-50/50">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={staggerContainer}
                            className="space-y-8"
                        >
                            <motion.div variants={fadeInUp}>
                                <h2 className="text-3xl font-bold text-[#11117E] mb-4 flex items-center gap-3">
                                    <div className="h-8 w-1 bg-[#C67905] rounded-full" />
                                    Our Mission
                                </h2>
                                <p className="text-gray-600 leading-relaxed text-lg">
                                    To provide top-tier construction and architectural solutions that blend innovation with tradition. We aim to exceed client expectations through quality craftsmanship, timely delivery, and transparent communication.
                                </p>
                            </motion.div>
                            <motion.div variants={fadeInUp}>
                                <h2 className="text-3xl font-bold text-[#11117E] mb-4 flex items-center gap-3">
                                    <div className="h-8 w-1 bg-[#C67905] rounded-full" />
                                    Our Vision
                                </h2>
                                <p className="text-gray-600 leading-relaxed text-lg">
                                    To be the leading construction firm known for sustainable practices and architectural marvels, setting new benchmarks in the civil engineering industry.
                                </p>
                            </motion.div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            <div className="aspect-square bg-white rounded-3xl shadow-2xl flex items-center justify-center p-8 border border-gray-100">
                                <Users className="w-32 h-32 text-[#11117E] opacity-10 absolute top-4 right-4" />
                                <div className="text-center z-10">
                                    <div className="text-6xl font-bold text-[#11117E] mb-2">10+</div>
                                    <div className="text-gray-500 font-medium">Years of Excellence</div>
                                    <div className="mt-8 grid grid-cols-2 gap-4">
                                        <div className="p-4 bg-gray-50 rounded-2xl">
                                            <div className="text-2xl font-bold text-[#C67905]">150+</div>
                                            <div className="text-xs text-gray-400 uppercase tracking-wider">Projects</div>
                                        </div>
                                        <div className="p-4 bg-gray-50 rounded-2xl">
                                            <div className="text-2xl font-bold text-[#C67905]">100%</div>
                                            <div className="text-xs text-gray-400 uppercase tracking-wider">Safety</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-24">
                <div className="container mx-auto px-4">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={staggerContainer}
                        className="text-center mb-16"
                    >
                        <motion.h2 variants={fadeInUp} className="text-4xl font-bold text-[#11117E] mb-4">Our Foundations</motion.h2>
                        <motion.p variants={fadeInUp} className="text-gray-500 max-w-xl mx-auto">The principles that guide every project we undertake.</motion.p>
                    </motion.div>

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={staggerContainer}
                        className="grid md:grid-cols-4 gap-8"
                    >
                        {[
                            { icon: <Shield className="w-10 h-10" />, title: "Integrity", desc: "Honesty in every brick we lay. Transparent pricing and clear communication." },
                            { icon: <Target className="w-10 h-10" />, title: "Quality", desc: "Uncompromised standards in materials and structural integrity." },
                            { icon: <Users className="w-10 h-10" />, title: "Customer Focus", desc: "Your dream is our priority. We build spaces that tell your story." },
                            { icon: <History className="w-10 h-10" />, title: "Experience", desc: "Years of specialized industry expertise in complex civil works." },
                        ].map((item, idx) => (
                            <motion.div
                                key={idx}
                                variants={fadeInUp}
                                whileHover={{ y: -10 }}
                                className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all border border-gray-50 text-center"
                            >
                                <div className="flex justify-center mb-6 text-[#C67905]">{item.icon}</div>
                                <h3 className="text-xl font-bold mb-3 text-[#11117E]">{item.title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
