"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Team", href: "/team" },
    { name: "Syllabus", href: "/syllabus" },
    { name: "Projects", href: "/projects" },
    { name: "Pricing", href: "/pricing" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "glass py-3" : "bg-space-black/80 backdrop-blur-sm py-5"}`}>
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3">
                    <img src="/logo.svg" alt="Bato and Bay" className="w-10 h-10" />
                    <span className="font-display text-lg font-bold gradient-text hidden sm:block">
                        BATO &amp; BAY
                    </span>
                </Link>

                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={`text-sm transition-colors relative group ${pathname === link.href ? "text-neon-blue" : "text-gray-300 hover:text-neon-blue"
                                }`}
                        >
                            {link.name}
                            <span className={`absolute -bottom-1 left-0 h-0.5 bg-neon-blue transition-all ${pathname === link.href ? "w-full" : "w-0 group-hover:w-full"
                                }`} />
                        </Link>
                    ))}
                </div>

                <Link
                    href="/pricing"
                    className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neon-blue/10 border border-neon-blue/50 text-neon-blue text-sm font-medium hover:bg-neon-blue/20 hover:border-neon-blue transition-all"
                >
                    Join Now <ArrowRight className="w-4 h-4" />
                </Link>

                <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 text-white">
                    <div className="w-6 h-5 flex flex-col justify-between">
                        <span className={`w-full h-0.5 bg-white transition-transform origin-left ${mobileMenuOpen ? "rotate-45" : ""}`} />
                        <span className={`w-full h-0.5 bg-white transition-opacity ${mobileMenuOpen ? "opacity-0" : ""}`} />
                        <span className={`w-full h-0.5 bg-white transition-transform origin-left ${mobileMenuOpen ? "-rotate-45" : ""}`} />
                    </div>
                </button>
            </div>

            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden glass overflow-hidden"
                    >
                        <div className="p-6 space-y-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={`block py-3 px-4 rounded-lg transition-colors ${pathname === link.href ? "text-neon-blue bg-neon-blue/10" : "text-gray-300 hover:text-neon-blue hover:bg-white/5"
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <Link
                                href="/pricing"
                                onClick={() => setMobileMenuOpen(false)}
                                className="block mt-4 text-center px-5 py-3 rounded-full bg-neon-blue/10 border border-neon-blue/50 text-neon-blue"
                            >
                                Join Now
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
