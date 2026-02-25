"use client";

import * as React from "react";
import Link from "next/link";
import { Facebook, Instagram, Linkedin, Twitter, MapPin, Phone, Mail, ArrowRight } from "lucide-react";
import Image from "next/image";

export function Footer() {
    const [mounted, setMounted] = React.useState(false);

    React.useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <footer className="bg-[#11117E] text-white overflow-hidden relative">
            {/* Top Branding Accent */}
            <div className="h-1.5 w-full bg-gradient-to-r from-[#C67905] via-yellow-600 to-[#C67905] opacity-80" />

            <div className="container mx-auto px-4 py-20 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8">
                    {/* Brand Section */}
                    <div className="md:col-span-4 space-y-8">
                        <Link href="/" className="inline-block transition-transform hover:scale-105 active:scale-95 duration-300">
                            <Image
                                src="/logo.png"
                                alt="Q Constructions Logo"
                                width={320}
                                height={110}
                                className="h-28 w-auto object-contain brightness-0 invert"
                            />
                        </Link>
                        <p className="text-gray-300 text-lg leading-relaxed max-w-sm">
                            Engineering excellence with over a decade of trust. We transform your visions into high-end structural realities.
                        </p>
                        <div className="flex space-x-5">
                            {[Facebook, Instagram, Linkedin, Twitter].map((Icon, idx) => (
                                <Link key={idx} href="#" className="p-3 bg-white/5 rounded-2xl text-gray-300 hover:text-white hover:bg-[#C67905] transition-all duration-300">
                                    <Icon className="h-6 w-6" />
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Quick Navigation */}
                    <div className="md:col-span-2">
                        <h3 className="text-xl font-bold mb-8 text-[#C67905] tracking-tight">Services</h3>
                        <ul className="space-y-4">
                            {["Turnkey Construction", "Architectural Design", "Project Management", "Renovation & Interiors", "Building Maintenance"].map((item) => (
                                <li key={item}>
                                    <Link href="/services" className="text-gray-400 hover:text-white hover:translate-x-2 transition-all flex items-center group">
                                        <ArrowRight className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="md:col-span-2">
                        <h3 className="text-xl font-bold mb-8 text-[#C67905] tracking-tight">Company</h3>
                        <ul className="space-y-4">
                            {["About Us", "Our Projects", "Packages", "Contact Us", "Privacy Policy"].map((item) => (
                                <li key={item}>
                                    <Link href={item === "About Us" ? "/about" : item === "Our Projects" ? "/projects" : item === "Packages" ? "/packages" : "/contact"} className="text-gray-400 hover:text-white hover:translate-x-2 transition-all flex items-center group">
                                        <ArrowRight className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="md:col-span-4">
                        <h3 className="text-xl font-bold mb-8 text-[#C67905] tracking-tight">Direct Support</h3>
                        <div className="p-8 bg-white/5 rounded-[2.5rem] border border-white/5 space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="p-2 bg-[#C67905]/20 rounded-xl text-[#C67905]">
                                    <MapPin className="h-5 w-5" />
                                </div>
                                <span className="text-gray-300 text-sm">123 Construction Ave, Civil Lines, <br /> Lucknow, UP - 226001</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="p-2 bg-[#C67905]/20 rounded-xl text-[#C67905]">
                                    <Phone className="h-5 w-5" />
                                </div>
                                <span className="text-gray-300 text-sm font-bold">+91 98765 43210</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="p-2 bg-[#C67905]/20 rounded-xl text-[#C67905]">
                                    <Mail className="h-5 w-5" />
                                </div>
                                <span className="text-gray-300 text-sm">info@qconstructions.com</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} Q Constructions. Designed for Engineering Excellence.</p>
                    <div className="flex gap-8 mt-4 md:mt-0">
                        <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
                        <Link href="#" className="hover:text-white transition-colors">Security</Link>
                    </div>
                </div>
            </div>

            {/* Subtle Design Element */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#C67905]/10 blur-[150px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/2" />
        </footer>
    );
}
