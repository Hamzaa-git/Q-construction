"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * LoadingScreen - A premium architectural preloader for Q Construction.
 * Features cinematic entrance/exit, smooth GPU-optimized motion, and luxury styling.
 */
export function LoadingScreen() {
    const [isLoading, setIsLoading] = React.useState(true);

    React.useEffect(() => {
        // Initial load delay to allow the premium branding to be established
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 3200);

        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence mode="wait">
            {isLoading && (
                <motion.div
                    key="preloader"
                    initial={{ opacity: 1 }}
                    exit={{
                        opacity: 0,
                        transition: { duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] }
                    }}
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#020420] overflow-hidden"
                >
                    {/* Architectural Blueprint Grid */}
                    <div className="absolute inset-0 opacity-[0.1] pointer-events-none"
                        style={{
                            backgroundImage: `
                                linear-gradient(to right, white 1px, transparent 1px),
                                linear-gradient(to bottom, white 1px, transparent 1px)
                            `,
                            backgroundSize: '40px 40px'
                        }}
                    />
                    <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                        style={{
                            backgroundImage: `
                                linear-gradient(to right, white 1px, transparent 1px),
                                linear-gradient(to bottom, white 1px, transparent 1px)
                            `,
                            backgroundSize: '8px 8px'
                        }}
                    />

                    {/* Technical Blueprint Elements */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
                        <motion.line
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 1 }}
                            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                            x1="5%" y1="10%" x2="95%" y2="10%" stroke="white" strokeWidth="1"
                        />
                        <motion.line
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 1 }}
                            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                            x1="10%" y1="5%" x2="10%" y2="95%" stroke="white" strokeWidth="1"
                        />
                        <text x="6%" y="9%" fill="white" fontSize="10" className="font-mono">REF: Q-CON-001</text>
                        <text x="91%" y="9%" fill="white" fontSize="10" className="font-mono">REV: 2.1</text>
                    </svg>

                    <div className="relative flex flex-col items-center">
                        {/* Blueprint Brand Reveal */}
                        <div className="flex flex-col items-center text-center">
                            {/* The "Q" with Sketch Effect */}
                            <div className="relative mb-2">
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                                    className="text-[#C67905] text-[150px] md:text-[220px] font-black leading-none select-none relative z-10"
                                    style={{ textShadow: '4px 4px 15px rgba(0,0,0,0.5)' }}
                                >
                                    Q
                                </motion.div>
                                {/* Construction Sketch Lines for Q */}
                                <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] md:w-[300px] h-[200px] md:h-[300px] pointer-events-none opacity-30">
                                    <motion.circle
                                        cx="150" cy="150" r="100"
                                        fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="5,10"
                                        initial={{ pathLength: 0, rotate: 0 }}
                                        animate={{ pathLength: 1, rotate: 360 }}
                                        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                                    />
                                    <motion.rect
                                        x="50" y="50" width="200" height="200"
                                        fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="10,20"
                                        initial={{ pathLength: 0 }}
                                        animate={{ pathLength: 1 }}
                                        transition={{ duration: 2.5, ease: "easeInOut" }}
                                    />
                                </svg>
                            </div>

                            {/* The "Constructions" Technical Reveal */}
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1, duration: 1.2, ease: "easeOut" }}
                                className="relative py-3 px-8 border-y border-white/10"
                            >
                                <h2 className="text-2xl md:text-5xl font-bold tracking-[0.3em] text-white uppercase font-mono">
                                    Constructions
                                </h2>

                                {/* Dimension Line Effect */}
                                <div className="absolute -left-6 top-1/2 -translate-y-1/2 w-6 h-[1px] bg-white/20" />
                                <div className="absolute -right-6 top-1/2 -translate-y-1/2 w-6 h-[1px] bg-white/20" />
                            </motion.div>

                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 0.6, y: 0 }}
                                transition={{ delay: 1.8, duration: 1, ease: "easeOut" }}
                                className="mt-8 text-[12px] md:text-sm tracking-[0.4em] uppercase text-white font-mono italic"
                            >
                                Let your dreams be our project
                            </motion.p>
                        </div>
                    </div>

                    {/* Technical Crosshairs and Vignette */}
                    <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.2 }}
                        transition={{ duration: 3 }}
                        className="fixed inset-0 pointer-events-none"
                    >
                        <div className="absolute top-1/2 left-0 w-full h-[0.5px] bg-white/10" />
                        <div className="absolute left-1/2 top-0 h-full w-[0.5px] bg-white/10" />
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
