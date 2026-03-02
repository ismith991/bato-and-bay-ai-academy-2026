"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowRight, Rocket, Sparkles, ChevronDown, Brain, Globe, Code, Zap } from "lucide-react";
import FadeIn from "@/components/FadeIn";

const HeroScene = dynamic(() => import("@/components/HeroScene"), { ssr: false });

export default function HomePage() {
  return (
    <div className="noise-overlay">
      {/* ===== HERO ===== */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="three-canvas">
          <HeroScene />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-space-black/60 via-transparent to-space-black pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-24">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8">
              <Sparkles className="w-4 h-4 text-neon-green" />
              <span className="text-sm text-gray-300">Registered in Canada 🇨🇦</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-display text-5xl md:text-7xl font-black mb-6 leading-tight"
          >
            <span className="gradient-text">Bato and Bay</span>
            <br />
            <span className="text-white text-3xl md:text-5xl leading-snug">
              Learn Real-World AI Skills That Actually Matter
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed"
          >
            The road from Nepal to AI mastery starts here. Build powerful 24/7 agents using OpenClaw, Ollama, and modern tools — on your laptop or cheap VPS.
            <span className="text-neon-blue"> No more limits.</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/pricing"
              className="btn-neon group relative px-8 py-4 rounded-full bg-gradient-to-r from-neon-red to-neon-blue text-white font-semibold text-lg overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Join the First Batch – Early Bird 219 CAD
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
            <button className="px-8 py-4 rounded-full glass border border-gray-600/50 text-gray-300 font-medium text-lg hover:border-neon-blue hover:text-neon-blue transition-all flex items-center gap-2">
              <Rocket className="w-5 h-5" />
              Watch 90-Second Demo
            </button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="mt-8 text-sm text-gray-500"
          >
            Founded by <span className="text-neon-green">Shreet Thakurathi</span> and <span className="text-neon-green">Ismith Tiwari</span>, powered from Canada.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <a href="#highlights" className="flex flex-col items-center gap-2 text-gray-500 hover:text-neon-blue transition-colors">
            <span className="text-xs uppercase tracking-widest">Explore</span>
            <ChevronDown className="w-5 h-5 animate-bounce" />
          </a>
        </motion.div>
      </section>

      {/* ===== HIGHLIGHTS ===== */}
      <section id="highlights" className="py-28">
        <div className="max-w-6xl mx-auto px-6">
          <FadeIn className="text-center mb-16">
            <span className="text-neon-green text-sm font-medium tracking-widest uppercase mb-4 block">Why Bato &amp; Bay</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold">
              What Sets Us <span className="gradient-text">Apart</span>
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Brain, title: "Practical Skills", desc: "8 real projects — not just theory slides. Build portfolio-ready AI apps.", color: "text-neon-red", bg: "bg-neon-red/10" },
              { icon: Code, title: "Run AI Locally", desc: "Ollama + free models. No API bills, no rate limits, full privacy.", color: "text-neon-blue", bg: "bg-neon-blue/10" },
              { icon: Zap, title: "AI Agents", desc: "Master OpenClaw — the open-source sensation for autonomous agents.", color: "text-neon-green", bg: "bg-neon-green/10" },
              { icon: Globe, title: "Global Ready", desc: "From Nepal to the world. Canadian-registered, globally recognized.", color: "text-neon-blue", bg: "bg-neon-blue/10" },
            ].map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.1}>
                <div className="glass-card rounded-xl p-6 h-full hover:translate-y-[-4px] transition-transform duration-300">
                  <div className={`w-12 h-12 rounded-lg ${item.bg} flex items-center justify-center mb-4`}>
                    <item.icon className={`w-6 h-6 ${item.color}`} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-neon-red/5 via-neon-blue/5 to-neon-green/5" />
        <FadeIn className="relative max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
            Ready to take the <span className="neon-text-red">Bato</span> toward the <span className="neon-text-blue">global Bay</span>?
          </h2>
          <p className="text-lg text-gray-300 mb-8">Join our first cohort and shape your future with practical AI skills.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/pricing" className="btn-neon inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-neon-red via-neon-blue to-neon-green text-white font-bold text-lg">
              Secure Your Spot Now <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/syllabus" className="px-8 py-4 rounded-full glass border border-gray-600/50 text-gray-300 font-medium hover:border-neon-blue hover:text-neon-blue transition-all">
              View Full Syllabus
            </Link>
          </div>
          <p className="mt-6 text-sm text-gray-500">🇨🇦 Registered in Canada • Secure payments via Stripe</p>
        </FadeIn>
      </section>
    </div>
  );
}
