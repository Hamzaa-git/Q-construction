"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Shield, Star, Crown, Zap, MapPin, User, Phone, Lock, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/animations";

const constructionPlans = [
    {
        name: "Basic",
        price: "₹1650/sq.ft",
        desc: "Essential quality for budget-friendly homes.",
        features: [
            "Standard Red Bricks",
            "Vitrified Tiles (₹50-60/sqft)",
            "Standard CP Fittings",
            "Internal Flush Doors",
            "6 Months Maintenance",
        ],
        theme: "basic",
        icon: <Shield className="w-8 h-8" />,
    },
    {
        name: "Premium",
        price: "₹1950/sq.ft",
        desc: "Superior finish with branded materials.",
        features: [
            "Machine-cut Red Bricks",
            "Premium Tiles (₹80-100/sqft)",
            "Branded CP Fittings (Jaguar/Kohler)",
            "Teak Wood Main Door",
            "1 Year Maintenance",
        ],
        theme: "premium",
        icon: <Star className="w-8 h-8" />,
    },
    {
        name: "Royal",
        price: "₹2450/sq.ft",
        desc: "Luxury living with top-tier specifications.",
        features: [
            "AAC Blocks/Red Bricks",
            "Italian Marble Flooring",
            "High-end Automation",
            "Imported Fittings",
            "2 Years Maintenance",
        ],
        theme: "royal",
        icon: <Crown className="w-8 h-8" />,
    },
    {
        name: "Luxury",
        price: "Custom",
        desc: "The pinnacle of opulence and custom design.",
        features: [
            "Custom Architecture",
            "Imported Marble/Granite",
            "Smart Home Full Suite",
            "Lifetime Structure Warranty",
            "Dedicated Project Manager",
        ],
        theme: "luxury",
        icon: <Zap className="w-8 h-8" />,
    },
];

import { GOOGLE_SHEETS_URL } from "@/lib/constants";

export default function PackagesPage() {
    const [hasAccess, setHasAccess] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        service: "General Enquiry - Packages"
    });

    useEffect(() => {
        const checkStatus = () => {
            const submitted = localStorage.getItem("q_constructions_enquiry_submitted");
            if (submitted === "true") {
                setHasAccess(true);
            }
        };
        checkStatus();
        window.addEventListener('storage', checkStatus);
        return () => window.removeEventListener('storage', checkStatus);
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // 1. Send to Google Sheets
        if (GOOGLE_SHEETS_URL) {
            try {
                const params = new URLSearchParams({
                    name: formData.name,
                    phone: formData.phone,
                    email: formData.email,
                    service: formData.service,
                    message: "User unlocked packages pricing"
                });

                await fetch(GOOGLE_SHEETS_URL, {
                    method: 'POST',
                    mode: 'no-cors',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: params.toString()
                });
            } catch (error) {
                console.error('Error submitting to Google Sheets:', error);
            }
        }

        // 2. Open WhatsApp
        const message = `Hello Q Constructions,\n\nI'm interested in viewing your construction packages.\n\nName: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}`;
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/919876543210?text=${encodedMessage}`;

        localStorage.setItem("q_constructions_enquiry_submitted", "true");
        setHasAccess(true);
        setIsSubmitting(false);
        window.open(whatsappUrl, "_blank");
    };

    return (
        <div className="flex flex-col min-h-screen bg-white font-sans">
            {/* Header */}
            <section className="relative py-24 md:py-32 overflow-hidden">
                <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] pointer-events-none" />
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={staggerContainer}
                    >
                        <motion.h1
                            variants={fadeInUp}
                            className="text-4xl md:text-7xl font-bold text-[#11117E] mb-6 tracking-tight"
                        >
                            Tailored <span className="text-[#C67905]">Construction</span> Packages
                        </motion.h1>
                        <motion.p
                            variants={fadeInUp}
                            className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
                        >
                            Choose the perfect foundation for your dream home. <br className="hidden md:block" />
                            Transparent pricing, uncompromised quality, peace of mind.
                        </motion.p>
                    </motion.div>
                </div>
            </section>

            <AnimatePresence mode="wait">
                {!hasAccess ? (
                    <motion.section
                        key="gate"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="pb-24 container mx-auto px-4 flex justify-center"
                    >
                        <div className="w-full max-w-xl bg-white border border-gray-100 shadow-2xl rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-[#C67905]/5 rounded-full -translate-y-1/2 translate-x-1/2" />

                            <div className="relative z-10 text-center mb-10">
                                <div className="w-16 h-16 bg-[#11117E]/5 text-[#11117E] rounded-2xl flex items-center justify-center mx-auto mb-6">
                                    <Lock className="w-8 h-8" />
                                </div>
                                <h2 className="text-3xl font-bold text-[#11117E] mb-4">View Package Details</h2>
                                <p className="text-gray-500">Please provide your details to unlock our premium construction pricing and detailed specifications.</p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-[#11117E] ml-1 uppercase tracking-wider">Full Name</label>
                                    <div className="relative">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                        <input
                                            required
                                            type="text"
                                            placeholder="Your Name"
                                            className="w-full bg-gray-50 border border-gray-100 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-[#C67905]/20 focus:border-[#C67905] transition-all"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-[#11117E] ml-1 uppercase tracking-wider">Phone Number</label>
                                    <div className="relative">
                                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                        <input
                                            required
                                            type="tel"
                                            placeholder="+91 XXXXX XXXXX"
                                            className="w-full bg-gray-50 border border-gray-100 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-[#C67905]/20 focus:border-[#C67905] transition-all"
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-[#11117E] ml-1 uppercase tracking-wider">Email Address</label>
                                    <div className="relative">
                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                        <input
                                            required
                                            type="email"
                                            placeholder="arjun@example.com"
                                            className="w-full bg-gray-50 border border-gray-100 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-[#C67905]/20 focus:border-[#C67905] transition-all"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <Button
                                    disabled={isSubmitting}
                                    type="submit"
                                    className="w-full bg-[#11117E] hover:bg-[#C67905] text-white py-8 text-lg font-bold rounded-xl transition-all shadow-xl disabled:opacity-50"
                                >
                                    {isSubmitting ? "Unlocking..." : "Unlock Prices & Details"}
                                </Button>
                            </form>
                        </div>
                    </motion.section>
                ) : (
                    <motion.div
                        key="packages"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8 }}
                    >
                        {/* Packages Section */}
                        <section className="pb-24">
                            <div className="container mx-auto px-4 md:px-6">
                                <motion.div
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                    variants={staggerContainer}
                                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
                                >
                                    {constructionPlans.map((plan, index) => {
                                        const isRoyal = plan.theme === "royal";

                                        return (
                                            <motion.div
                                                key={index}
                                                variants={fadeInUp}
                                                whileHover={{ y: -10 }}
                                                className={cn(
                                                    "flex flex-col h-full rounded-[2.5rem] p-8 border transition-all duration-500 bg-white",
                                                    isRoyal ? "border-[#C67905] shadow-2xl scale-105" : "border-gray-100 shadow-xl"
                                                )}
                                            >
                                                {isRoyal && (
                                                    <div className="bg-[#C67905] text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1 rounded-full w-fit mb-6 absolute -top-3 left-1/2 -translate-x-1/2 shadow-lg">
                                                        Most Popular
                                                    </div>
                                                )}

                                                <div className="mb-8">
                                                    <div className="text-[#11117E] mb-6">{plan.icon}</div>
                                                    <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-2">
                                                        {plan.name}
                                                    </h3>
                                                    <div className="text-3xl font-bold text-[#11117E]">
                                                        {plan.price}
                                                    </div>
                                                </div>

                                                <p className="text-gray-500 text-sm mb-8 leading-relaxed">
                                                    {plan.desc}
                                                </p>

                                                <div className="h-px bg-gray-100 w-full mb-8" />

                                                <ul className="space-y-4 mb-10 flex-1">
                                                    {plan.features.map((feature, i) => {
                                                        const displayFeature = !hasAccess && feature.includes("₹")
                                                            ? feature.replace(/₹\s?\d+([-–]\d+)?\/(sqft|sq\.ft)/g, "[Price Locked]")
                                                            : feature;

                                                        return (
                                                            <li key={i} className="flex items-start text-sm font-medium text-gray-600 group">
                                                                <Check className="w-5 h-5 text-[#C67905] mr-3 shrink-0" />
                                                                {displayFeature}
                                                            </li>
                                                        );
                                                    })}
                                                </ul>

                                                <Button
                                                    className={cn(
                                                        "w-full py-7 font-bold text-base rounded-2xl transition-all duration-300",
                                                        isRoyal
                                                            ? "bg-[#11117E] text-white hover:bg-[#C67905]"
                                                            : "bg-gray-50 text-[#11117E] hover:bg-[#11117E] hover:text-white"
                                                    )}
                                                    asChild
                                                >
                                                    <Link href="/contact">Get Estimate</Link>
                                                </Button>
                                            </motion.div>
                                        );
                                    })}
                                </motion.div>
                            </div>
                        </section>

                        {/* CTA Section */}
                        <section className="py-24 bg-gray-50">
                            <div className="container mx-auto px-4 text-center">
                                <motion.div
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                    variants={fadeInUp}
                                    className="max-w-3xl mx-auto"
                                >
                                    <h2 className="text-3xl md:text-5xl font-bold text-[#11117E] mb-6">
                                        Need a custom requirement?
                                    </h2>
                                    <p className="text-xl text-gray-600 mb-10 leading-relaxed">
                                        Our experts are here to guide you. Book a free consultation today and let's build something extraordinary together.
                                    </p>
                                    <Button
                                        size="lg"
                                        className="bg-[#C67905] text-white px-12 py-8 text-xl font-bold rounded-2xl hover:bg-[#11117E] transition-all shadow-xl hover:scale-105 active:scale-95"
                                        asChild
                                    >
                                        <Link href="/contact">Free Consultation</Link>
                                    </Button>
                                </motion.div>
                            </div>
                        </section>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
