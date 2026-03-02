"use client";

import { motion } from "framer-motion";
import { Code, Brain, Eye, Cloud, Bot, Globe, Server } from "lucide-react";
import FadeIn, { StaggerContainer, StaggerItem } from "@/components/FadeIn";

const weeks = [
  {
    week: "Week 1-2",
    title: "Advanced Python & Coding Languages for AI Agents",
    description: "Master Python (OOP, async, decorators) and essential web languages (JavaScript basics) — the foundation every future AI engineer needs.",
    icon: Code,
    color: "red" as const,
  },
  {
    week: "Week 3",
    title: "Introduction to Machine Learning",
    description: "From basics to building real models with Scikit-learn and PyTorch — understand how intelligent systems learn.",
    icon: Brain,
    color: "blue" as const,
  },
  {
    week: "Week 4",
    title: "Computer Vision Mastery with OpenCV",
    description: "Full setup and GPU acceleration. Build practical projects like Nepali license plate detection and smart attendance.",
    icon: Eye,
    color: "green" as const,
  },
  {
    week: "Week 5",
    title: "AI APIs, Paid Gateways & Their Real Limitations",
    description: "Explore OpenAI, Anthropic, Gemini and their rate limits, costs, and privacy issues — why smart engineers go beyond them.",
    icon: Cloud,
    color: "red" as const,
  },
  {
    week: "Week 6",
    title: "Ollama Local Models – Requirements, Free Models & Zero-Cost Power",
    description: "Install Ollama, hardware requirements, best free models (Llama 3.1, Gemma, DeepSeek), build private RAG with Nepali data.",
    icon: Server,
    color: "blue" as const,
  },
  {
    week: "Week 7",
    title: "The Viral Future – OpenClaw AI Agent Mastery",
    description: "Install the open-source sensation and build autonomous 24/7 agents that control WhatsApp, email, browser, and more.",
    icon: Bot,
    color: "green" as const,
  },
  {
    week: "Week 8",
    title: "Full-Stack AI Web Development, Backend & VPS/Cloud Deployment",
    description: "FastAPI backend, modern frontend, Docker, cheap VPS (Hostinger $5 template, DigitalOcean, Render) — deploy your agents live.",
    icon: Globe,
    color: "red" as const,
  },
];

const colorMap = {
  red: { border: "border-l-neon-red", text: "text-neon-red", bg: "bg-neon-red/10", dot: "bg-neon-red", shadow: "shadow-[0_0_15px_rgba(255,0,34,0.4)]" },
  blue: { border: "border-l-neon-blue", text: "text-neon-blue", bg: "bg-neon-blue/10", dot: "bg-neon-blue", shadow: "shadow-[0_0_15px_rgba(0,221,255,0.4)]" },
  green: { border: "border-l-neon-green", text: "text-neon-green", bg: "bg-neon-green/10", dot: "bg-neon-green", shadow: "shadow-[0_0_15px_rgba(0,255,153,0.4)]" },
};

export default function SyllabusTimeline() {
  return (
    <div className="relative">
      {/* Timeline line */}
      <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-neon-red via-neon-blue to-neon-green opacity-40" />

      <StaggerContainer className="space-y-10" staggerDelay={0.12}>
        {weeks.map((item, index) => {
          const c = colorMap[item.color];
          const isEven = index % 2 === 0;

          return (
            <StaggerItem key={item.week}>
              <div className={`relative flex items-start ${isEven ? "md:flex-row" : "md:flex-row-reverse"}`}>
                {/* Timeline dot */}
                <div className={`absolute left-6 md:left-1/2 w-3 h-3 rounded-full -translate-x-1/2 mt-6 ${c.dot} ${c.shadow}`} />

                {/* Card */}
                <div className={`ml-14 md:ml-0 md:w-[45%] ${isEven ? "md:mr-auto md:pr-10" : "md:ml-auto md:pl-10"}`}>
                  <div className={`glass-card rounded-xl p-5 border-l-4 ${c.border} hover:translate-y-[-2px] transition-transform duration-300`}>
                    <div className="flex items-start gap-3">
                      <div className={`p-2.5 rounded-lg ${c.bg} shrink-0`}>
                        <item.icon className={`w-5 h-5 ${c.text}`} />
                      </div>
                      <div>
                        <span className={`text-xs font-medium tracking-wider ${c.text}`}>
                          {item.week}
                        </span>
                        <h3 className="text-lg font-bold text-white mt-1 mb-1.5">
                          {item.title}
                        </h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </StaggerItem>
          );
        })}
      </StaggerContainer>
    </div>
  );
}
