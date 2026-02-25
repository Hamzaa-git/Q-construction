"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { GOOGLE_SHEETS_URL } from "@/lib/constants";
import { useState } from "react";

export default function ContactPage() {
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);

        const formData = new FormData(e.currentTarget);
        const firstName = formData.get("firstName") as string;
        const lastName = formData.get("lastName") as string;
        const email = formData.get("email") as string;
        const phone = formData.get("phone") as string;
        const service = formData.get("service") as string;
        const message = formData.get("message") as string;

        // 1. Send to Google Sheets (if URL is provided)
        if (GOOGLE_SHEETS_URL) {
            try {
                // Use URLSearchParams to avoid preflight CORS check
                const params = new URLSearchParams({
                    firstName,
                    lastName,
                    email,
                    phone,
                    service,
                    message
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
        const text = `Hello Q Constructions,\n\nI have a new inquiry.\n\nName: ${firstName} ${lastName}\nEmail: ${email}\nPhone: ${phone}\nService/Enquiry: ${service}\nMessage: ${message}`;
        const encodedText = encodeURIComponent(text);

        localStorage.setItem("q_constructions_enquiry_submitted", "true");
        window.open(`https://wa.me/919876543210?text=${encodedText}`, "_blank");

        setIsSubmitting(false);
    };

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
                            Let's Build <span className="text-[#C67905]">Together</span>
                        </motion.h1>
                        <motion.p
                            variants={fadeInUp}
                            className="text-xl text-gray-600 leading-relaxed"
                        >
                            Have a project in mind? reach out for a consultation, quote, or site visit. <br className="hidden md:block" />
                            Our team of experts is ready to assist you at every step.
                        </motion.p>
                    </motion.div>
                </div>
            </section>

            <section className="py-20 container mx-auto px-4">
                <div className="grid lg:grid-cols-12 gap-16">
                    {/* Contact Info */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={staggerContainer}
                        className="lg:col-span-5 space-y-12"
                    >
                        <motion.div variants={fadeInUp}>
                            <h2 className="text-3xl font-bold text-[#11117E] mb-8">Reach Out</h2>
                            <div className="space-y-8">
                                {[
                                    { icon: <MapPin />, title: "Head Office", lines: ["123 Construction Ave, Civil Lines", "Lucknow, UP - 226001"] },
                                    { icon: <Phone />, title: "Contact Numbers", lines: ["+91 98765 43210", "+91 12345 67890"] },
                                    { icon: <Mail />, title: "Email Support", lines: ["info@qconstructions.com", "service@qconstructions.com"] },
                                    { icon: <Clock />, title: "Working Hours", lines: ["Mon - Sat: 9:00 AM - 6:00 PM", "Sun: Site Visits Only"] },
                                ].map((item, idx) => (
                                    <div key={idx} className="flex items-start gap-6 group">
                                        <div className="p-4 bg-gray-50 rounded-2xl text-[#C67905] group-hover:bg-[#11117E] group-hover:text-white transition-colors duration-300">
                                            {item.icon}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-[#11117E] text-lg mb-1">{item.title}</h3>
                                            {item.lines.map((line, lIdx) => (
                                                <p key={lIdx} className="text-gray-500">{line}</p>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div variants={fadeInUp} className="h-64 bg-gray-50 rounded-[2rem] border border-gray-100 flex items-center justify-center relative overflow-hidden group">
                            <div className="absolute inset-0 bg-[#11117E]/5 group-hover:bg-[#11117E]/10 transition-colors" />
                            <MapPin className="w-12 h-12 text-[#11117E] opacity-20" />
                            <span className="text-sm font-semibold text-[#11117E]/40 uppercase tracking-widest z-10">Google Map View</span>
                        </motion.div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeInUp}
                        className="lg:col-span-7 bg-white p-10 md:p-16 rounded-[3rem] shadow-2xl border border-gray-50"
                    >
                        <h2 className="text-3xl font-bold text-[#11117E] mb-8">Inquiry Form</h2>
                        <form onSubmit={handleSubmit} className="space-y-8">
                            <div className="grid md:grid-cols-2 gap-8">
                                <div className="space-y-3">
                                    <Label htmlFor="firstName" className="text-xs font-bold uppercase tracking-widest text-[#11117E]/60 ml-1">First Name</Label>
                                    <Input id="firstName" name="firstName" placeholder="Arjun" className="h-14 rounded-2xl bg-gray-50 border-gray-100 focus:bg-white" required />
                                </div>
                                <div className="space-y-3">
                                    <Label htmlFor="lastName" className="text-xs font-bold uppercase tracking-widest text-[#11117E]/60 ml-1">Last Name</Label>
                                    <Input id="lastName" name="lastName" placeholder="Sharma" className="h-14 rounded-2xl bg-gray-50 border-gray-100 focus:bg-white" required />
                                </div>
                            </div>

                            <div className="space-y-3">
                                <Label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-[#11117E]/60 ml-1">Email Address</Label>
                                <Input id="email" name="email" type="email" placeholder="arjun@example.com" className="h-14 rounded-2xl bg-gray-50 border-gray-100 focus:bg-white" required />
                            </div>

                            <div className="space-y-3">
                                <Label htmlFor="phone" className="text-xs font-bold uppercase tracking-widest text-[#11117E]/60 ml-1">Phone Number</Label>
                                <Input id="phone" name="phone" type="tel" placeholder="+91 98765 43210" className="h-14 rounded-2xl bg-gray-50 border-gray-100 focus:bg-white" required />
                            </div>

                            <div className="space-y-3">
                                <Label htmlFor="service" className="text-xs font-bold uppercase tracking-widest text-[#11117E]/60 ml-1">Nature of Enquiry</Label>
                                <select
                                    id="service"
                                    name="service"
                                    className="flex h-14 w-full rounded-2xl border-gray-100 bg-gray-50 px-4 py-2 text-sm font-medium text-[#11117E] focus:outline-none focus:ring-2 focus:ring-[#11117E]/20"
                                    required
                                >
                                    <option value="">Select an option</option>
                                    <option value="General Enquiry">General Enquiry</option>
                                    <option value="Turnkey Construction">Turnkey Construction</option>
                                    <option value="Architectural Design">Architectural Design</option>
                                    <option value="Renovation & Interiors">Renovation & Interiors</option>
                                    <option value="Building Maintenance">Building Maintenance</option>
                                    <option value="Project Management">Project Management</option>
                                </select>
                            </div>

                            <div className="space-y-3">
                                <Label htmlFor="message" className="text-xs font-bold uppercase tracking-widest text-[#11117E]/60 ml-1">Message</Label>
                                <Textarea id="message" name="message" placeholder="Describe your project requirements..." className="min-h-[160px] rounded-2xl bg-gray-50 border-gray-100 focus:bg-white p-6" required />
                            </div>

                            <Button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-[#11117E] hover:bg-[#C67905] h-16 rounded-2xl text-xl font-bold shadow-xl shadow-[#11117E]/10 transition-all active:scale-95 disabled:opacity-70 flex items-center justify-center gap-3"
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2 className="w-6 h-6 animate-spin" />
                                        Sending...
                                    </>
                                ) : (
                                    "Send Message"
                                )}
                            </Button>
                        </form>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
