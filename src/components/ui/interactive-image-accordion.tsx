"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

// --- Data for the image accordion ---
const accordionItems = [
    {
        id: 1,
        title: 'Project Management',
        imageUrl: 'https://images.unsplash.com/photo-1541888946425-d81bb19480c5?q=80&w=2070&auto=format&fit=crop',
    },
    {
        id: 2,
        title: 'Turnkey Construction',
        imageUrl: 'https://images.unsplash.com/photo-1503387762-592dea58da21?q=80&w=2070&auto=format&fit=crop',
    },
    {
        id: 3,
        title: 'Architectural Design',
        imageUrl: 'https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?q=80&w=2070&auto=format&fit=crop',
    },
    {
        id: 4,
        title: 'Renovation & Interior',
        imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069&auto=format&fit=crop',
    },
    {
        id: 5,
        title: 'Building Maintenance',
        imageUrl: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=2070&auto=format&fit=crop',
    },
];

// --- Accordion Item Component ---
interface AccordionItemProps {
    item: typeof accordionItems[0];
    isActive: boolean;
    onMouseEnter: () => void;
}

const AccordionItem = ({ item, isActive, onMouseEnter }: AccordionItemProps) => {
    return (
        <div
            className={`
        relative h-[450px] rounded-2xl overflow-hidden cursor-pointer
        transition-all duration-700 ease-in-out border border-white/10
        ${isActive ? 'w-[400px] shadow-2xl scale-100' : 'w-[60px] opacity-70 grayscale hover:grayscale-0 hover:opacity-100'}
      `}
            onMouseEnter={onMouseEnter}
        >
            {/* Background Image */}
            <img
                src={item.imageUrl}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-110"
            />
            {/* Dark overlay for better text readability */}
            <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-60'}`}></div>

            {/* Caption Text */}
            <span
                className={`
          absolute text-white font-bold whitespace-nowrap
          transition-all duration-500 ease-in-out
          ${isActive
                        ? 'bottom-8 left-1/2 -translate-x-1/2 rotate-0 text-2xl drop-shadow-lg text-[#C67905]'
                        : 'text-sm bottom-24 left-1/2 -translate-x-1/2 rotate-90 uppercase tracking-widest'
                    }
        `}
            >
                {item.title}
            </span>
        </div>
    );
};


// --- Main Hero Component ---
export function LandingAccordionItem() {
    const [activeIndex, setActiveIndex] = useState(1); // Default to Turnkey

    const handleItemHover = (index: number) => {
        setActiveIndex(index);
    };

    return (
        <section className="bg-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#11117E]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

            <div className="container mx-auto px-4 py-12 md:py-20 flex flex-col lg:flex-row items-center justify-between gap-12">

                {/* Left Side: Text Content */}
                <div className="w-full lg:w-1/2 text-center lg:text-left space-y-6">
                    <div className="inline-block px-4 py-1.5 rounded-full bg-[#11117E]/5 text-[#11117E] text-sm font-bold tracking-wider uppercase mb-2">
                        Professional Construction Services
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold text-[#11117E] leading-tight tracking-tighter">
                        Building Excellence, <br />
                        <span className="text-[#C67905]">Delivering Trust</span>
                    </h1>
                    <p className="text-lg text-gray-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                        Q Constructions provides end-to-end solutions for your dream projects. From architectural design to turnkey completion, we ensure quality in every brick.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
                        <Button size="lg" className="bg-[#11117E] hover:bg-[#1a1a8e] text-white px-10 py-7 text-lg rounded-xl shadow-xl transition-all hover:scale-105" asChild>
                            <Link href="/contact">Get a Free Quote</Link>
                        </Button>
                        <Button size="lg" variant="outline" className="border-[#C67905] text-[#C67905] hover:bg-[#C67905] hover:text-white px-10 py-7 text-lg rounded-xl transition-all hover:scale-105" asChild>
                            <Link href="/projects">Our Projects</Link>
                        </Button>
                    </div>
                </div>

                {/* Right Side: Image Accordion */}
                <div className="w-full lg:w-1/2">
                    <div className="flex flex-row items-center justify-center gap-3 md:gap-4 p-4 min-h-[500px]">
                        {accordionItems.map((item, index) => (
                            <AccordionItem
                                key={item.id}
                                item={item}
                                isActive={index === activeIndex}
                                onMouseEnter={() => handleItemHover(index)}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
