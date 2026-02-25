"use client";

import { GLSLHills } from "@/components/ui/glsl-hills";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function DemoPage() {
    return (
        <div className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-white">
            {/* Background Shader */}
            <div className="absolute inset-0 z-0">
                <GLSLHills />
            </div>

            {/* Content Overlay */}
            <motion.div
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
                className="relative z-10 text-center max-w-4xl px-4 pointer-events-none"
            >
                <motion.h1
                    variants={fadeInUp}
                    className="text-6xl md:text-8xl font-bold text-[#11117E] mb-6 tracking-tight leading-none"
                >
                    <span className="italic font-light text-[#C67905] block text-5xl md:text-6xl mb-4">
                        Designs That Speak
                    </span>
                    Louder than Words
                </motion.h1>

                <motion.p
                    variants={fadeInUp}
                    className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed"
                >
                    We craft stunning visuals and engineering masterpieces that help your vision stand out and connect with the world.
                </motion.p>

                <motion.div
                    variants={fadeInUp}
                    className="mt-12 flex items-center justify-center gap-6 pointer-events-auto"
                >
                    <button className="bg-[#11117E] text-white px-10 py-5 rounded-2xl font-bold shadow-2xl shadow-[#11117E]/20 hover:bg-[#C67905] transition-all active:scale-95">
                        Explore Works
                    </button>
                    <button className="border border-gray-200 text-[#11117E] px-10 py-5 rounded-2xl font-bold hover:bg-gray-50 transition-all active:scale-95">
                        Our Process
                    </button>
                </motion.div>
            </motion.div>

            {/* Subtle Gradient Overlays for "White Design" feel */}
            <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-white to-transparent pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none" />
        </div>
    );
}
