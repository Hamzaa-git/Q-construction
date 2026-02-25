"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { ShieldCheck, PenTool, CheckCircle2, Droplets, Layout, Home } from "lucide-react";

export default function ServicesPage() {
    const services = [
        {
            title: "Turnkey Construction",
            description: "Complete construction solution from design to handover. We handle everything including materials, labor, and supervision.",
            features: ["Material Procurement", "Labor Management", "Site Supervision", "Quality Control"],
            icon: <ShieldCheck className="w-12 h-12" />
        },
        {
            title: "Architectural & structural",
            description: "Modern, functional, and aesthetic designs. We provide 2D plans, 3D elevations, and structural drawings.",
            features: ["2D Floor Plans", "3D Elevations", "Structural Analysis", "Vaastu Consultation"],
            icon: <PenTool className="w-12 h-12" />
        },
        {
            title: "Project Management & Consultation",
            description: "Expert guidance and professional oversight to ensure your construction project stays on time, within budget, and meets all quality standards.",
            features: ["Cost Estimation", "Project Scheduling", "Vendor Management", "Quality Audits"],
            icon: <CheckCircle2 className="w-12 h-12" />
        },
        {
            title: "Renovation & Interiors",
            description: "Transforming spaces with bespoke interior design and structural renovations. We create luxury living environments.",
            features: ["Modular Kitchens", "False Ceilings", "Smart Home Integration", "Structural Retrofitting"],
            icon: <Home className="w-12 h-12" />
        },
        {
            title: "Building Maintenance",
            description: "Comprehensive maintenance services to ensure your property remains in pristine condition for years.",
            features: ["Electrical & Plumbing", "Painting Works", "Landscape Maintenance", "Preventive Upkeep"],
            icon: <Layout className="w-12 h-12" />
        },
        {
            title: "Waterproofing Solutions",
            description: "Advanced waterproofing for terraces, bathrooms, and basements to protect your structure from moisture.",
            features: ["Leak Detection", "Chemical Coating", "Membrane Application", "Warranty Assured"],
            icon: <Droplets className="w-12 h-12" />
        }
    ];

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
                            Specialized <span className="text-[#C67905]">Services</span>
                        </motion.h1>
                        <motion.p
                            variants={fadeInUp}
                            className="text-xl text-gray-600 leading-relaxed"
                        >
                            From complex civil engineering to bespoke interior design, <br className="hidden md:block" />
                            we deliver high-end solutions for every structural need.
                        </motion.p>
                    </motion.div>
                </div>
            </section>

            <section className="py-20 container mx-auto px-4">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            variants={fadeInUp}
                            whileHover={{ y: -12, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.1)" }}
                            className="group p-10 border border-gray-100 rounded-[2.5rem] bg-white shadow-xl hover:shadow-2xl transition-all duration-500"
                        >
                            <div className="text-[#C67905] mb-8 group-hover:scale-110 transition-transform duration-500">{service.icon}</div>
                            <h3 className="text-2xl font-bold text-[#11117E] mb-4">{service.title}</h3>
                            <p className="text-gray-500 mb-8 leading-relaxed h-24">{service.description}</p>
                            <ul className="space-y-3">
                                {service.features.map((feature, i) => (
                                    <li key={i} className="flex items-center text-sm font-medium text-gray-600">
                                        <div className="w-1.5 h-1.5 bg-[#C67905] rounded-full mr-3 opacity-60" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </motion.div>
            </section>
        </div>
    );
}
