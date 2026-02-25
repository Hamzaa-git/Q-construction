"use client";

import { motion, useInView, Variants } from "framer-motion";
import { useRef } from "react";

interface AnimatedContentProps {
    children: React.ReactNode;
    distance?: number;
    direction?: "vertical" | "horizontal";
    reverse?: boolean;
    duration?: number;
    ease?: any;
    initialOpacity?: number;
    animateOpacity?: boolean;
    scale?: number;
    threshold?: number;
    delay?: number;
}

const AnimatedContent = ({
    children,
    distance = 100,
    direction = "vertical",
    reverse = false,
    duration = 1.6,
    ease = [0.22, 1, 0.36, 1], // Quint Out / Power3.out equivalent for smooth, cinematic feel
    initialOpacity = 0,
    animateOpacity = true,
    scale = 1,
    threshold = 0.1,
    delay = 0,
}: AnimatedContentProps) => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: threshold });

    const getVariants = (): Variants => {
        const initialPos = reverse ? -distance : distance;
        const x = direction === "horizontal" ? initialPos : 0;
        const y = direction === "vertical" ? initialPos : 0;

        return {
            hidden: {
                x,
                y,
                opacity: animateOpacity ? initialOpacity : 1,
                scale: scale,
            },
            visible: {
                x: 0,
                y: 0,
                opacity: 1,
                scale: 1,
                transition: {
                    duration,
                    ease: ease,
                    delay,
                },
            },
        };
    };

    return (
        <motion.div
            ref={ref}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={getVariants()}
        >
            {children}
        </motion.div>
    );
};

export default AnimatedContent;
