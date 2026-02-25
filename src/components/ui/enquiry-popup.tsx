"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { X, MessageSquare, Send, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { GOOGLE_SHEETS_URL } from "@/lib/constants";

export function EnquiryPopup() {
    const [isOpen, setIsOpen] = React.useState(false);
    const [hasOpened, setHasOpened] = React.useState(false);
    const [isSubmitting, setIsSubmitting] = React.useState(false);

    React.useEffect(() => {
        const timer = setTimeout(() => {
            if (!hasOpened) {
                setIsOpen(true);
                setHasOpened(true);
            }
        }, 8000); // Open after 8 seconds

        return () => clearTimeout(timer);
    }, [hasOpened]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);

        const formData = new FormData(e.currentTarget);
        const name = formData.get("name") as string;
        const phone = formData.get("phone") as string;
        const email = formData.get("email") as string;
        const service = formData.get("service") as string;
        const message = formData.get("message") as string;

        // 1. Send to Google Sheets (if URL is provided)
        if (GOOGLE_SHEETS_URL) {
            try {
                // Use URLSearchParams to avoid preflight CORS check
                const params = new URLSearchParams({
                    name,
                    phone,
                    email,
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
        const text = `Hello Q Constructions, I am interested in your services.\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nService Interested: ${service}\nMessage: ${message}`;
        const encodedText = encodeURIComponent(text);

        localStorage.setItem("q_constructions_enquiry_submitted", "true");
        window.open(`https://wa.me/919876543210?text=${encodedText}`, "_blank");

        setIsSubmitting(false);
        setIsOpen(false);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#11117E]/30 backdrop-blur-md p-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="bg-white rounded-[3rem] shadow-2xl w-full max-w-lg overflow-hidden relative border border-white/20"
                    >
                        {/* Header Background Accent */}
                        <div className="absolute top-0 left-0 right-0 h-2 bg-[#C67905]" />

                        <div className="relative p-10 md:p-14">
                            <button
                                onClick={() => setIsOpen(false)}
                                className="absolute right-8 top-8 p-2 rounded-2xl bg-gray-50 text-gray-400 hover:text-[#11117E] transition-all"
                            >
                                <X className="h-5 w-5" />
                            </button>

                            <div className="mb-10 text-center md:text-left">
                                <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-[#11117E]/5 text-[#11117E] mb-6">
                                    <MessageSquare className="w-8 h-8" />
                                </div>
                                <h2 className="text-3xl font-bold text-[#11117E] mb-3 tracking-tight">Free Consultation</h2>
                                <p className="text-gray-500 leading-relaxed">
                                    Fill out the form below and our engineering team will reach out via WhatsApp immediately.
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-3">
                                        <Label htmlFor="pop-name" className="text-xs font-bold uppercase tracking-widest text-[#11117E]/60 ml-1">Your Name</Label>
                                        <Input id="pop-name" name="name" placeholder="John" className="h-14 rounded-2xl bg-gray-50 border-transparent focus:bg-white" required />
                                    </div>
                                    <div className="space-y-3">
                                        <Label htmlFor="pop-phone" className="text-xs font-bold uppercase tracking-widest text-[#11117E]/60 ml-1">Phone Number</Label>
                                        <Input id="pop-phone" name="phone" placeholder="+91 98765..." className="h-14 rounded-2xl bg-gray-50 border-transparent focus:bg-white" required />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <Label htmlFor="pop-email" className="text-xs font-bold uppercase tracking-widest text-[#11117E]/60 ml-1">Email Address</Label>
                                    <Input id="pop-email" name="email" type="email" placeholder="john@example.com" className="h-14 rounded-2xl bg-gray-50 border-transparent focus:bg-white" required />
                                </div>
                                <div className="space-y-3">
                                    <Label htmlFor="pop-service" className="text-xs font-bold uppercase tracking-widest text-[#11117E]/60 ml-1">Nature of Enquiry</Label>
                                    <select
                                        id="pop-service"
                                        name="service"
                                        className="flex h-14 w-full rounded-2xl border-transparent bg-gray-50 px-4 py-2 text-sm font-medium text-[#11117E] focus:outline-none focus:ring-2 focus:ring-[#11117E]/20"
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
                                    <Label htmlFor="pop-message" className="text-xs font-bold uppercase tracking-widest text-[#11117E]/60 ml-1">Quick Message</Label>
                                    <Textarea id="pop-message" name="message" placeholder="Optional details..." className="min-h-[100px] rounded-2xl bg-gray-50 border-transparent focus:bg-white p-4" />
                                </div>
                                <Button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full h-16 rounded-[1.5rem] text-xl font-bold bg-[#11117E] hover:bg-[#C67905] shadow-xl shadow-[#11117E]/10 flex items-center justify-center gap-3 transition-all active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <Loader2 className="w-6 h-6 animate-spin" />
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            <Send className="w-5 h-5" />
                                            Send Enquiry
                                        </>
                                    )}
                                </Button>
                            </form>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
