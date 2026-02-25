"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check, CheckCircle2, ShieldCheck, PenTool, Star, Crown, Zap, Home as HomeIcon, Lock } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { fadeInUp, staggerContainer, scaleIn, slideInLeft, slideInRight, hoverScale, heroReveal } from "@/lib/animations";
import { HeroParallax } from "@/components/ui/hero-parallax";
import { products } from "@/lib/constants";
import Image from "next/image";

const services = [
  {
    title: "Turnkey Construction",
    description: "End-to-end construction services from ground breaking to final handover.",
    icon: <ShieldCheck className="h-10 w-10 text-primary" />,
  },
  {
    title: "Architectural Design",
    description: "Innovative and sustainable architectural designs tailored to your vision.",
    icon: <PenTool className="h-10 w-10 text-primary" />,
  },
  {
    title: "Project Management",
    description: "Expert project management and consultation for seamless, on-time execution.",
    icon: <CheckCircle2 className="h-10 w-10 text-primary" />,
  },
  {
    title: "Renovation & Interiors",
    description: "Bespoke interior design and structural renovation to transform your spaces.",
    icon: <HomeIcon className="h-10 w-10 text-primary" />,
  },
  {
    title: "Building Maintenance",
    description: "Reliable maintenance services to keep your property in peak condition.",
    icon: <ShieldCheck className="h-10 w-10 text-primary" />,
  },
];

const constructionPlans = [
  {
    name: "Basic",
    price: "₹1650/sq.ft",
    desc: "Essential quality for budget-friendly homes.",
    features: ["Standard Red Bricks", "Vitrified Tiles (₹50-60/sqft)", "Standard CP Fittings", "Internal Flush Doors", "6 Months Maintenance"],
    theme: "basic",
    icon: <ShieldCheck className="w-6 h-6" />,
  },
  {
    name: "Premium",
    price: "₹1950/sq.ft",
    desc: "Superior finish with branded materials.",
    features: ["Machine-cut Red Bricks", "Premium Tiles (₹80-100/sqft)", "Branded CP Fittings (Jaguar/Kohler)", "Teak Wood Main Door", "1 Year Maintenance"],
    theme: "premium",
    icon: <Star className="w-6 h-6" />,
  },
  {
    name: "Royal",
    price: "₹2450/sq.ft",
    desc: "Luxury living with top-tier specifications.",
    features: ["AAC Blocks/Red Bricks", "Italian Marble Flooring", "High-end Automation", "Imported Fittings", "2 Years Maintenance"],
    theme: "royal",
    icon: <Crown className="w-6 h-6" />,
  },
  {
    name: "Luxury",
    price: "Custom",
    desc: "The pinnacle of opulence and custom design.",
    features: ["Custom Architecture", "Imported Marble/Granite", "Smart Home Full Suite", "Lifetime Structure Warranty", "Dedicated Project Manager"],
    theme: "luxury",
    icon: <Zap className="w-6 h-6" />,
  }
];

export default function Home() {
  const [isUnlocked, setIsUnlocked] = useState(false);

  useEffect(() => {
    const checkStatus = () => {
      const submitted = localStorage.getItem("q_constructions_enquiry_submitted");
      if (submitted === "true") {
        setIsUnlocked(true);
      }
    };
    checkStatus();
    // Listen for storage changes (for sync across tabs)
    window.addEventListener('storage', checkStatus);
    return () => window.removeEventListener('storage', checkStatus);
  }, []);
  return (
    <div className="flex flex-col min-h-screen bg-surface-light font-sans">
      {/* Hero Section */}
      <HeroParallax products={products} />

      {/* Services Overview */}
      <section className="py-16 bg-surface-light relative">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] pointer-events-none" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="mb-16 text-center"
          >
            <motion.div variants={fadeInUp}>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-primary-dark mb-4">Our Expertise</h2>
              <div className="h-1 w-20 bg-primary mx-auto rounded-full" />
              <p className="mt-4 text-gray-600 max-w-2xl mx-auto">We provide comprehensive construction solutions tailored to meet the highest standards of quality and safety.</p>
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover="hover"
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100 group"
              >
                <motion.div variants={hoverScale} className="mb-4 p-3 bg-surface-light rounded-lg inline-block">{service.icon}</motion.div>
                <h3 className="text-xl font-bold mb-2 text-primary-dark group-hover:text-primary transition-colors">{service.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                <Link href="/services" className="text-primary font-semibold flex items-center hover:underline">
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-12 text-center">
            <Button variant="secondary" className="bg-white text-primary-dark hover:bg-gray-50 border border-gray-200 hover:scale-105 transition-transform" asChild>
              <Link href="/services">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section className="py-16 bg-white relative overflow-hidden">
        {/* Decorative background blob */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-dark/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-primary-dark mb-4">Our Packages</h2>
              <div className="h-1 w-20 bg-primary mx-auto rounded-full mb-6" />
              <p className="text-gray-600 max-w-2xl mx-auto">
                Transparent pricing models designed to suit every requirement. Choose from our specialized construction packages.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {constructionPlans.map((plan, index) => {
                const isBasic = plan.theme === "basic";
                const isPremium = plan.theme === "premium";
                const isRoyal = plan.theme === "royal";
                const isLuxury = plan.theme === "luxury";

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className={cn(
                      "flex flex-col p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden border",
                      isBasic && "bg-[#F4F7FB] border-blue-100 shadow-sm hover:shadow-md", // Lightest Blue-Gray
                      isPremium && "bg-[#2D2D6A] border-transparent text-white shadow-lg", // Medium Muted Blue
                      isRoyal && "bg-[#11117E] border-transparent text-white shadow-lg", // Brand Primary
                      isLuxury && "bg-[#05051A] border-transparent text-white shadow-xl" // Deepest Midnight
                    )}
                  >
                    {(isPremium || isRoyal || isLuxury) && (
                      <div className="absolute inset-0 bg-noise opacity-10 pointer-events-none" />
                    )}

                    <div className="relative z-10">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className={cn("text-2xl font-bold", isBasic ? "text-primary-dark" : "text-white")}>{plan.name}</h3>
                        {isUnlocked ? (
                          <span className={cn("text-lg font-bold", isBasic ? "text-primary" : "text-[#C67905]")}>{plan.price}</span>
                        ) : (
                          <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest opacity-60">
                            <Lock className="w-3 h-3" />
                            Price Hidden
                          </div>
                        )}
                      </div>
                      <p className={cn("text-sm mb-6 opacity-90", isBasic ? "text-slate-600" : "text-white/80")}>{plan.desc}</p>
                    </div>

                    <div className="flex-1 relative z-10">
                      <ul className="space-y-4 mb-8">
                        {plan.features.map((feature, i) => {
                          // Redact price-like info if locked
                          const displayFeature = !isUnlocked && feature.includes("₹")
                            ? feature.replace(/₹\s?\d+([-–]\d+)?\/(sqft|sq\.ft)/g, "[Price Locked]")
                            : feature;

                          return (
                            <li key={i} className="flex items-start text-sm">
                              <CheckCircle2 className={cn("h-5 w-5 mr-3 shrink-0 mt-0.5", isBasic ? "text-[#C67905]" : "text-[#C67905]")} />
                              <span className={cn("leading-tight", isBasic ? "text-slate-700" : "text-white/90")}>{displayFeature}</span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                    <Button
                      className={cn(
                        "w-full mt-auto font-semibold text-base py-6 relative z-10 shadow-none",
                        isBasic && "bg-white border border-slate-200 text-primary-dark hover:bg-primary-dark hover:text-white",
                        isPremium && "bg-white/10 text-white hover:bg-white hover:text-[#2D2D6A] backdrop-blur-sm",
                        isRoyal && "bg-[#C67905] text-white hover:bg-white hover:text-[#11117E]",
                        isLuxury && "bg-[#C67905] text-white hover:bg-white hover:text-black"
                      )}
                      asChild
                    >
                      <Link href="/packages">View Details</Link>
                    </Button>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-12 text-center">
              <Button size="lg" variant="outline" className="border-primary-dark text-primary-dark hover:bg-primary-dark hover:text-white transition-colors" asChild>
                <Link href="/packages">Compare All Packages</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Project Preview */}
      <section className="py-16 bg-primary-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-noise opacity-30" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <div className="flex flex-col md:flex-row justify-between items-end mb-12">
              <motion.div variants={slideInLeft}>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Featured Projects</h2>
                <p className="text-gray-300 max-w-xl">Take a look at some of our finest work. We take pride in delivering excellence across residential and commercial sectors.</p>
              </motion.div>
              <motion.div variants={slideInRight}>
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-primary-dark mt-4 md:mt-0 transition-transform hover:scale-105" asChild>
                  <Link href="/projects">View Full Portfolio</Link>
                </Button>
              </motion.div>
            </div>

            <motion.div
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {products.filter(p => (p as any).slug).map((product, index) => (
                <motion.div
                  key={index}
                  variants={scaleIn}
                  whileHover={{ scale: 1.03, transition: { duration: 0.4 } }}
                  className="group relative aspect-video overflow-hidden rounded-xl bg-secondary border border-white/10 shadow-lg cursor-pointer"
                >
                  <Link href={product.link} className="block w-full h-full">
                    <Image
                      src={product.thumbnail}
                      alt={product.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent group-hover:from-black/95 transition-all" />
                    <div className="absolute bottom-4 left-4 p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500 w-full">
                      <h4 className="text-xl font-bold text-white group-hover:text-primary transition-colors pr-8">
                        {product.title}
                      </h4>
                      <p className="text-sm text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 flex items-center">
                        {product.category} <ArrowRight className="ml-2 h-3 w-3 inline" />
                      </p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-surface-light">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary-dark mb-6">Ready to Build Your Dream Project?</h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Contact Q Constructions today for a free consultation and quote. We are committed to turning your vision into reality.
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button size="lg" className="bg-primary hover:bg-opacity-90 text-white px-10 py-6 text-lg shadow-lg hover:shadow-primary/30" asChild>
                <Link href="/contact">Start Your Project</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
