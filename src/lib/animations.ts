import { Variants, Easing } from "framer-motion";

export const EASING = [0.25, 0.4, 0.25, 1] as Easing; // "Luxury" Smooth Cubic Bezier
export const DURATION = {
    FAST: 0.4,
    NORMAL: 0.6,
    SLOW: 0.8,
    CINEMATIC: 1.2,
};

export const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: DURATION.NORMAL,
            ease: EASING,
        },
    },
};

export const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.2,
        },
    },
};

export const scaleIn: Variants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: DURATION.NORMAL,
            ease: EASING,
        },
    },
};

export const slideInLeft: Variants = {
    hidden: { opacity: 0, x: -60 },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            duration: DURATION.NORMAL,
            ease: EASING,
        },
    },
};

export const slideInRight: Variants = {
    hidden: { opacity: 0, x: 60 },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            duration: DURATION.NORMAL,
            ease: EASING,
        },
    },
};

export const hoverScale: Variants = {
    hover: {
        scale: 1.03,
        y: -8,
        transition: {
            duration: DURATION.FAST,
            ease: EASING,
        },
    },
    tap: {
        scale: 0.98,
    },
};

export const heroReveal: Variants = {
    hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
    visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: {
            duration: DURATION.CINEMATIC,
            ease: EASING,
        },
    },
};
