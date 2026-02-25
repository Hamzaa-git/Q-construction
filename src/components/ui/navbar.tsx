"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const navigation = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Projects", href: "/projects" },
    { name: "Packages", href: "/packages" },
    { name: "Contact", href: "/contact" },
];

export function Navbar() {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = React.useState(false);
    const [mounted, setMounted] = React.useState(false);

    React.useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return <div className="h-24" />; // Placeholder to prevent layout shift

    return (
        <header className="sticky top-0 z-[60] w-full border-b border-gray-100/50 bg-white/80 backdrop-blur-xl">
            <div className="container mx-auto px-4 sm:px-6">
                <div className="flex h-24 items-center justify-between">
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center group transition-transform hover:scale-105 active:scale-95 duration-300">
                            <Image
                                src="/logo.png"
                                alt="Q Constructions Logo"
                                width={320}
                                height={110}
                                className="h-28 w-auto object-contain"
                                priority
                            />
                        </Link>
                    </div>

                    <div className="hidden lg:block">
                        <div className="flex items-center space-x-2">
                            {navigation.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={cn(
                                        "relative px-4 py-2 text-sm font-bold transition-all duration-300 rounded-xl",
                                        pathname === item.href
                                            ? "text-[#11117E] bg-gray-50/50"
                                            : "text-gray-500 hover:text-[#C67905] hover:bg-gray-50/30"
                                    )}
                                >
                                    {item.name}
                                    {pathname === item.href && (
                                        <motion.div
                                            layoutId="nav-active"
                                            className="absolute bottom-1 left-4 right-4 h-0.5 bg-[#C67905] rounded-full"
                                        />
                                    )}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div className="hidden md:flex items-center gap-4">
                        <Button
                            className="bg-[#11117E] text-white hover:bg-[#C67905] h-12 px-8 rounded-2xl font-bold shadow-lg shadow-blue-900/10 transition-all active:scale-95"
                            asChild
                        >
                            <Link href="/contact">Get a Quote</Link>
                        </Button>
                    </div>

                    <div className="lg:hidden flex items-center pr-2">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-3 rounded-2xl bg-gray-50 text-[#11117E] hover:bg-gray-100 transition-colors"
                        >
                            {isOpen ? (
                                <X className="h-6 w-6" />
                            ) : (
                                <Menu className="h-6 w-6" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="lg:hidden absolute top-24 left-0 right-0 border-b border-gray-100 bg-white shadow-2xl z-50 overflow-hidden"
                    >
                        <div className="p-6 space-y-2">
                            {navigation.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    onClick={() => setIsOpen(false)}
                                    className={cn(
                                        "block px-6 py-4 rounded-[1.5rem] text-lg font-bold transition-all",
                                        pathname === item.href
                                            ? "text-[#11117E] bg-[#11117E]/5 translate-x-1"
                                            : "text-gray-500 hover:bg-gray-50"
                                    )}
                                >
                                    {item.name}
                                </Link>
                            ))}
                            <div className="pt-4 px-2">
                                <Button className="w-full h-16 rounded-[1.5rem] text-lg font-bold bg-[#11117E] text-white" asChild>
                                    <Link href="/contact" onClick={() => setIsOpen(false)}>Get Started</Link>
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
