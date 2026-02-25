"use client";

import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";
import { products } from "@/lib/constants";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import Link from "next/link";

interface Product {
    title: string;
    slug?: string;
    link: string;
    thumbnail: string;
    category: string;
    images?: string[];
}

export default function ProjectDetailPage() {
    const params = useParams();
    const router = useRouter();
    const slug = params.slug as string;

    const project = (products as Product[]).find((p) => p.slug === slug);

    if (!project) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white">
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-[#11117E] mb-4">Project Not Found</h1>
                    <Link href="/projects" className="text-[#C67905] font-bold hover:underline">
                        Back to Projects
                    </Link>
                </div>
            </div>
        );
    }

    const galleryImages = project.images || [project.thumbnail];

    return (
        <div className="bg-white min-h-screen font-sans">
            {/* Header */}
            <section className="relative py-20 md:py-28 overflow-hidden bg-gray-50">
                <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] pointer-events-none" />
                <div className="container mx-auto px-4 relative z-10">
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={staggerContainer}
                        className="max-w-4xl"
                    >
                        <motion.button
                            onClick={() => router.back()}
                            variants={fadeInUp}
                            className="flex items-center text-sm font-bold text-[#11117E] mb-8 hover:text-[#C67905] transition-colors"
                        >
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            BACK TO PORTFOLIO
                        </motion.button>

                        <motion.div variants={fadeInUp}>
                            <span className="inline-block bg-[#11117E] text-white px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-4">
                                {project.category}
                            </span>
                            <h1 className="text-5xl md:text-8xl font-bold text-[#11117E] mb-6 tracking-tight">
                                {project.title}
                            </h1>
                            <p className="text-xl text-gray-600 leading-relaxed max-w-2xl">
                                Exceptional structural integrity and aesthetic precision. This project showcases our commitment to high-end construction and meticulous execution.
                            </p>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Gallery Grid */}
            <section className="py-20 container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {galleryImages.map((img: string, idx: number) => (
                        <motion.div
                            key={idx}
                            whileHover={{ scale: 1.02 }}
                            transition={{ duration: 0.4 }}
                            className={`relative overflow-hidden rounded-3xl shadow-lg ${idx === 0 ? "md:col-span-2 md:row-span-2 aspect-[4/3]" : "aspect-square"
                                }`}
                        >
                            <Image
                                src={img}
                                alt={`${project.title} - Image ${idx + 1}`}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            />
                        </motion.div>
                    ))}
                </motion.div>
            </section>

            {/* CTA */}
            <section className="py-24 bg-[#11117E]">
                <div className="container mx-auto px-4 text-center text-white">
                    <h2 className="text-4xl md:text-5xl font-bold mb-8">Inspired by this project?</h2>
                    <p className="text-blue-100/70 mb-12 max-w-xl mx-auto text-lg text-balance">
                        Let's build something equally remarkable for you. Our engineers are ready to bring your vision to life.
                    </p>
                    <button className="bg-[#C67905] text-white px-12 py-5 rounded-2xl font-bold hover:bg-white hover:text-[#11117E] transition-all shadow-2xl scale-110">
                        Discuss Your Requirements
                    </button>
                </div>
            </section>
        </div>
    );
}
