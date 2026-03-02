"use client";

import { Globe, Brain, Rocket, Users, Target, TrendingUp } from "lucide-react";
import FadeIn from "@/components/FadeIn";

export default function AboutContent() {
    return (
        <div className="pt-28 pb-16 noise-overlay">
            {/* Header */}
            <section className="max-w-5xl mx-auto px-6 mb-20">
                <FadeIn className="text-center">
                    <span className="text-neon-green text-sm font-medium tracking-widest uppercase mb-4 block">Our Vision</span>
                    <h1 className="font-display text-4xl md:text-6xl font-bold mb-6">
                        Connecting the <span className="neon-text-red">Bato</span> of Nepal
                        <br />to the <span className="neon-text-blue">Bay</span> of Global Opportunities
                    </h1>
                </FadeIn>
            </section>

            {/* Story */}
            <section className="max-w-4xl mx-auto px-6 mb-20">
                <FadeIn>
                    <div className="glass-card rounded-2xl p-8 md:p-12">
                        <p className="text-lg text-gray-300 leading-relaxed mb-6">
                            <strong className="text-white">Bato and Bay</strong> was founded by{" "}
                            <strong className="text-neon-green">Shreet Thakurathi</strong> and{" "}
                            <strong className="text-neon-green">Ismith Tiwari</strong> to connect talented Nepali computer
                            engineers with world-class opportunities abroad.
                        </p>
                        <p className="text-lg text-gray-300 leading-relaxed mb-6">
                            We begin with our flagship <span className="text-neon-blue">Future AI Engineer Bootcamp</span> —
                            an 8-week intensive program that teaches you practical, real-world AI skills you can use immediately.
                            No fluff, no endless theory slides. Just hands-on building.
                        </p>
                        <p className="text-lg text-gray-300 leading-relaxed">
                            We will soon expand into high-value niches such as <span className="text-neon-blue">Tax, Finance, Entrepreneurship</span>, and more —
                            always with the same practical, project-driven approach.
                        </p>
                    </div>
                </FadeIn>
            </section>

            {/* Values */}
            <section className="max-w-6xl mx-auto px-6 mb-20">
                <FadeIn className="text-center mb-14">
                    <h2 className="font-display text-3xl md:text-4xl font-bold">
                        What We <span className="gradient-text">Stand For</span>
                    </h2>
                </FadeIn>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { icon: Target, title: "Practical First", desc: "Every skill we teach is immediately applicable. Build 8 real portfolio projects in 8 weeks.", color: "text-neon-red", bg: "bg-neon-red/10" },
                        { icon: Users, title: "Community Driven", desc: "Small cohorts for personal attention. Lifetime access to our growing alumni network.", color: "text-neon-blue", bg: "bg-neon-blue/10" },
                        { icon: TrendingUp, title: "Career Focused", desc: "LinkedIn profile reviews, career roadmaps, and job referral network. We invest in your success.", color: "text-neon-green", bg: "bg-neon-green/10" },
                        { icon: Globe, title: "Global Reach", desc: "Registered in Canada, serving students worldwide. Your skills are globally recognized.", color: "text-neon-blue", bg: "bg-neon-blue/10" },
                        { icon: Brain, title: "AI-Native", desc: "We don't just teach AI — we use AI in everything we do. Our chatbot, tools, and curriculum are all AI-powered.", color: "text-neon-red", bg: "bg-neon-red/10" },
                        { icon: Rocket, title: "Future-Proof", desc: "OpenClaw, Ollama, local AI — we teach the stack of tomorrow, not yesterday's tools.", color: "text-neon-green", bg: "bg-neon-green/10" },
                    ].map((item, i) => (
                        <FadeIn key={item.title} delay={i * 0.08}>
                            <div className="glass-card rounded-xl p-6 h-full hover:translate-y-[-4px] transition-transform duration-300">
                                <div className={`w-11 h-11 rounded-lg ${item.bg} flex items-center justify-center mb-4`}>
                                    <item.icon className={`w-5 h-5 ${item.color}`} />
                                </div>
                                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                                <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </section>

            {/* Founders */}
            <section className="max-w-4xl mx-auto px-6">
                <FadeIn className="text-center mb-14">
                    <h2 className="font-display text-3xl md:text-4xl font-bold">
                        Meet the <span className="gradient-text">Founders</span>
                    </h2>
                </FadeIn>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                        { name: "Shreet Thakurathi", role: "Co-Founder" },
                        { name: "Ismith Tiwari", role: "Co-Founder" },
                    ].map((founder, i) => (
                        <FadeIn key={founder.name} delay={i * 0.15}>
                            <div className="glass-card rounded-xl p-8 text-center">
                                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-neon-red to-neon-blue mx-auto mb-4 flex items-center justify-center">
                                    <span className="text-2xl font-bold text-white">{founder.name[0]}</span>
                                </div>
                                <h3 className="text-xl font-bold text-white mb-1">{founder.name}</h3>
                                <p className="text-sm text-neon-blue">{founder.role}</p>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </section>
        </div>
    );
}
