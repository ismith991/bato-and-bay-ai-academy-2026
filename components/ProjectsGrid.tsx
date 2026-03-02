"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MessageSquare, Bot, Eye, Globe, Code, Database, Smartphone, Zap } from "lucide-react";
import { StaggerContainer, StaggerItem } from "@/components/FadeIn";

const projects = [
  { title: "Private Nepali Chatbot", description: "RAG-powered local chatbot trained on Nepali data with Ollama", icon: MessageSquare, gradient: "from-neon-red to-pink-500" },
  { title: "OpenClaw Freelance Agent", description: "Autonomous agent that finds and manages freelance gigs 24/7", icon: Bot, gradient: "from-neon-blue to-cyan-500" },
  { title: "Smart Vision App", description: "Computer vision app for Nepali license plate detection", icon: Eye, gradient: "from-neon-green to-emerald-500" },
  { title: "Deployed AI Web App", description: "Full-stack FastAPI + React deployment on VPS", icon: Globe, gradient: "from-purple-500 to-neon-red" },
  { title: "AI API Gateway", description: "Multi-provider AI routing with rate limiting", icon: Code, gradient: "from-neon-blue to-blue-600" },
  { title: "Local RAG System", description: "Private document Q&A using embedding models", icon: Database, gradient: "from-neon-green to-teal-500" },
  { title: "WhatsApp AI Assistant", description: "OpenClaw-powered WhatsApp business bot", icon: Smartphone, gradient: "from-green-500 to-neon-green" },
  { title: "AI Automation Suite", description: "Complete automation toolkit for business workflows", icon: Zap, gradient: "from-yellow-500 to-neon-red" },
];

export default function ProjectsGrid() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5" staggerDelay={0.08}>
      {projects.map((project, index) => (
        <StaggerItem key={project.title}>
          <motion.div
            onHoverStart={() => setHovered(index)}
            onHoverEnd={() => setHovered(null)}
            whileHover={{ y: -6, rotateX: 3, rotateY: -3 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            style={{ perspective: 800 }}
            className="h-full"
          >
            <div className="relative h-full glass-card rounded-xl p-5 cursor-pointer overflow-hidden">
              {/* Hover gradient */}
              <div
                className={`absolute inset-0 rounded-xl bg-gradient-to-br ${project.gradient} transition-opacity duration-300 ${hovered === index ? "opacity-[0.08]" : "opacity-0"
                  }`}
              />

              <div className="relative z-10">
                <div className={`w-11 h-11 rounded-lg bg-gradient-to-br ${project.gradient} flex items-center justify-center mb-3`}>
                  <project.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-base font-bold text-white mb-1.5">{project.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{project.description}</p>
              </div>

              <div className={`absolute top-0 right-0 w-14 h-14 bg-gradient-to-bl ${project.gradient} opacity-15 rounded-tr-xl rounded-bl-2xl`} />
            </div>
          </motion.div>
        </StaggerItem>
      ))}
    </StaggerContainer>
  );
}
