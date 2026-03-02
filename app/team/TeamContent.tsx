"use client";

import { motion } from "framer-motion";
import { Linkedin, Twitter, Github, Globe, MapPin, Award, Code, Brain, Users, Lock } from "lucide-react";
import FadeIn, { StaggerContainer, StaggerItem } from "@/components/FadeIn";
import Link from "next/link";

const founders = [
    {
        name: "Shreet Thakurathi",
        role: "Co-Founder & Lead Instructor",
        tag: "Co-Founder",
        location: "Canada 🇨🇦",
        bio: "Shreet is a passionate AI engineer and educator with deep expertise in building autonomous AI agents, local LLM deployment, and full-stack AI applications. With a background in computer science and hands-on engineering experience, he co-founded Bato and Bay AI Academy to bridge the gap between Nepal's talented engineers and global AI opportunities. His philosophy: real skills come from building real things.",
        specialties: ["OpenClaw AI Agents", "Ollama & Local LLMs", "Full-Stack AI Development", "Computer Vision", "AI Automation"],
        gradient: "from-neon-red to-neon-blue",
        initial: "S",
        social: {
            linkedin: "#",
            twitter: "#",
            github: "#",
        },
    },
    {
        name: "Ismith Tiwari",
        role: "Co-Founder & Curriculum Director",
        tag: "Co-Founder",
        location: "Canada 🇨🇦",
        bio: "Ismith is an AI practitioner and curriculum architect who believes that practical, job-ready education is the single most powerful way to unlock global opportunity. With experience in machine learning, AI API integration, and software engineering, he designed the Future AI Engineer Bootcamp curriculum from the ground up — ensuring every week builds toward real, deployable, portfolio-quality work.",
        specialties: ["Machine Learning", "AI APIs & Integration", "Python Engineering", "VPS & Cloud Deployment", "Curriculum Design"],
        gradient: "from-neon-blue to-neon-green",
        initial: "I",
        social: {
            linkedin: "#",
            twitter: "#",
            github: "#",
        },
    },
];

const teachers = [
    {
        name: "Coming Soon",
        role: "Python & Machine Learning Instructor",
        specialty: "Weeks 1-3",
        skills: ["Python OOP", "Async Programming", "Scikit-learn", "PyTorch"],
        icon: Code,
        color: "neon-red",
        placeholder: true,
    },
    {
        name: "Coming Soon",
        role: "Computer Vision Specialist",
        specialty: "Week 4",
        skills: ["OpenCV", "GPU Acceleration", "Object Detection", "Image Processing"],
        icon: Brain,
        color: "neon-blue",
        placeholder: true,
    },
    {
        name: "Coming Soon",
        role: "AI APIs & Local Models Expert",
        specialty: "Weeks 5-6",
        skills: ["OpenAI API", "Anthropic Claude", "Ollama", "RAG Systems"],
        icon: Globe,
        color: "neon-green",
        placeholder: true,
    },
    {
        name: "Coming Soon",
        role: "OpenClaw AI Agent Architect",
        specialty: "Week 7",
        skills: ["OpenClaw Framework", "Browser Automation", "WhatsApp Bots", "Autonomous Agents"],
        icon: Users,
        color: "neon-red",
        placeholder: true,
    },
    {
        name: "Coming Soon",
        role: "Full-Stack & DevOps Instructor",
        specialty: "Week 8",
        skills: ["FastAPI", "Docker", "VPS Deployment", "DigitalOcean"],
        icon: Lock,
        color: "neon-blue",
        placeholder: true,
    },
];

const colorMap: Record<string, { text: string; bg: string; border: string }> = {
    "neon-red": { text: "text-neon-red", bg: "bg-neon-red/10", border: "border-neon-red/30" },
    "neon-blue": { text: "text-neon-blue", bg: "bg-neon-blue/10", border: "border-neon-blue/30" },
    "neon-green": { text: "text-neon-green", bg: "bg-neon-green/10", border: "border-neon-green/30" },
};

export default function TeamContent() {
    return (
        <div className="pt-28 pb-20 noise-overlay">

            {/* ─── HERO ─── */}
            <section className="max-w-5xl mx-auto px-6 mb-24 text-center">
                <FadeIn>
                    <span className="text-neon-green text-sm font-medium tracking-widest uppercase mb-4 block">
                        The People Behind the Academy
                    </span>
                    <h1 className="font-display text-4xl md:text-6xl font-bold mb-6">
                        Meet Our <span className="gradient-text">Team</span>
                    </h1>
                    <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                        Bato and Bay AI Academy is built by engineers, for engineers.
                        Every instructor teaches what they actually use in the real world.
                    </p>
                </FadeIn>
            </section>

            {/* ─── FOUNDERS ─── */}
            <section className="max-w-6xl mx-auto px-6 mb-28">
                <FadeIn className="mb-14 text-center">
                    <h2 className="font-display text-3xl md:text-4xl font-bold">
                        Our <span className="gradient-text">Founders</span>
                    </h2>
                    <p className="text-gray-400 mt-3 max-w-xl mx-auto">
                        Two engineers who decided to change the path for Nepali talent worldwide.
                    </p>
                </FadeIn>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {founders.map((f, i) => (
                        <FadeIn key={f.name} delay={i * 0.15}>
                            <motion.div
                                whileHover={{ y: -6 }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                className="glass-card rounded-2xl overflow-hidden h-full"
                            >
                                {/* Colour bar */}
                                <div className={`h-1.5 w-full bg-gradient-to-r ${f.gradient}`} />

                                <div className="p-8">
                                    {/* Avatar + name */}
                                    <div className="flex items-start gap-5 mb-6">
                                        <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${f.gradient} flex items-center justify-center shrink-0 shadow-lg`}>
                                            <span className="text-3xl font-black text-white">{f.initial}</span>
                                        </div>
                                        <div>
                                            <div className="inline-block px-3 py-1 rounded-full bg-neon-blue/10 border border-neon-blue/30 text-neon-blue text-xs font-medium mb-2">
                                                {f.tag}
                                            </div>
                                            <h3 className="text-2xl font-bold text-white">{f.name}</h3>
                                            <p className="text-neon-blue text-sm mt-0.5">{f.role}</p>
                                            <p className="text-gray-500 text-xs mt-1 flex items-center gap-1">
                                                <MapPin className="w-3 h-3" /> {f.location}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Bio */}
                                    <p className="text-gray-300 text-sm leading-relaxed mb-6">{f.bio}</p>

                                    {/* Specialties */}
                                    <div className="mb-6">
                                        <p className="text-xs text-gray-500 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                                            <Award className="w-3 h-3" /> Specialties
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {f.specialties.map((s) => (
                                                <span key={s} className="px-3 py-1 rounded-full glass border border-gray-700/50 text-xs text-gray-300">
                                                    {s}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Social */}
                                    <div className="flex items-center gap-3 pt-4 border-t border-gray-700/50">
                                        {[
                                            { icon: Linkedin, href: f.social.linkedin, label: "LinkedIn" },
                                            { icon: Twitter, href: f.social.twitter, label: "Twitter" },
                                            { icon: Github, href: f.social.github, label: "GitHub" },
                                        ].map(({ icon: Icon, href, label }) => (
                                            <a
                                                key={label}
                                                href={href}
                                                className="p-2 rounded-lg glass hover:bg-neon-blue/10 hover:text-neon-blue text-gray-500 transition-colors"
                                                title={label}
                                            >
                                                <Icon className="w-4 h-4" />
                                            </a>
                                        ))}
                                        <span className="ml-auto text-xs text-gray-600">Coming soon: full profile</span>
                                    </div>
                                </div>
                            </motion.div>
                        </FadeIn>
                    ))}
                </div>
            </section>

            {/* ─── INSTRUCTORS ─── */}
            <section className="max-w-6xl mx-auto px-6 mb-20">
                <FadeIn className="mb-14 text-center">
                    <h2 className="font-display text-3xl md:text-4xl font-bold">
                        Our <span className="gradient-text">Instructors</span>
                    </h2>
                    <p className="text-gray-400 mt-3 max-w-xl mx-auto">
                        Expert practitioners are joining our team. Each instructor specialises in their bootcamp week so you always learn from someone who does it daily.
                    </p>
                </FadeIn>

                <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.1}>
                    {teachers.map((t) => {
                        const c = colorMap[t.color];
                        return (
                            <StaggerItem key={t.role}>
                                <motion.div
                                    whileHover={{ y: -5 }}
                                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                    className="glass-card rounded-xl p-6 h-full relative overflow-hidden"
                                >
                                    {/* Placeholder badge */}
                                    <div className="absolute top-4 right-4">
                                        <span className="px-2.5 py-1 rounded-full bg-gray-800 border border-gray-700/50 text-[10px] text-gray-500 font-medium">
                                            Joining Soon
                                        </span>
                                    </div>

                                    {/* Icon */}
                                    <div className={`w-12 h-12 rounded-xl ${c.bg} flex items-center justify-center mb-4`}>
                                        <t.icon className={`w-6 h-6 ${c.text}`} />
                                    </div>

                                    {/* Avatar placeholder */}
                                    <div className="w-16 h-16 rounded-2xl bg-gray-800 border-2 border-dashed border-gray-600 flex items-center justify-center mb-4">
                                        <Users className="w-7 h-7 text-gray-600" />
                                    </div>

                                    <p className={`text-xs font-medium tracking-wider mb-1 ${c.text}`}>{t.specialty}</p>
                                    <h3 className="text-lg font-bold text-gray-300 mb-0.5">{t.name}</h3>
                                    <p className="text-sm text-gray-400 mb-4">{t.role}</p>

                                    <div className="flex flex-wrap gap-1.5">
                                        {t.skills.map((skill) => (
                                            <span key={skill} className={`px-2.5 py-1 rounded-full text-[11px] border ${c.bg} ${c.border} ${c.text}`}>
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </motion.div>
                            </StaggerItem>
                        );
                    })}
                </StaggerContainer>
            </section>

            {/* ─── JOIN BANNER ─── */}
            <section className="max-w-4xl mx-auto px-6">
                <FadeIn>
                    <div className="glass-card rounded-2xl p-10 text-center">
                        <h3 className="font-display text-2xl md:text-3xl font-bold mb-4">
                            Want to <span className="neon-text-green">Teach With Us?</span>
                        </h3>
                        <p className="text-gray-400 max-w-lg mx-auto mb-6 text-sm leading-relaxed">
                            We're looking for passionate AI engineers and practitioners to join our instructor team.
                            If you're great at what you do and love teaching, we'd love to hear from you.
                        </p>
                        <Link
                            href="/about"
                            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-neon-green/10 border border-neon-green/40 text-neon-green font-medium hover:bg-neon-green/20 transition-all text-sm"
                        >
                            Learn more about us
                        </Link>
                    </div>
                </FadeIn>
            </section>

        </div>
    );
}
