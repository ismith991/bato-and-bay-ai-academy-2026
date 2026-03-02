"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import ProjectsGrid from "@/components/ProjectsGrid";

export default function ProjectsContent() {
    return (
        <div className="pt-28 pb-16 noise-overlay">
            <section className="max-w-6xl mx-auto px-6">
                <FadeIn className="text-center mb-16">
                    <span className="text-neon-green text-sm font-medium tracking-widest uppercase mb-4 block">
                        Build Real Projects
                    </span>
                    <h1 className="font-display text-4xl md:text-6xl font-bold mb-4">
                        Projects <span className="gradient-text">Showcase</span>
                    </h1>
                    <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                        By graduation, you'll have 8 portfolio-ready projects that prove your practical AI engineering skills to employers worldwide.
                    </p>
                </FadeIn>

                <ProjectsGrid />

                <FadeIn delay={0.3} className="mt-16 text-center">
                    <Link
                        href="/pricing"
                        className="btn-neon inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-neon-green to-neon-blue text-white font-semibold text-lg"
                    >
                        Start Building <ArrowRight className="w-5 h-5" />
                    </Link>
                </FadeIn>
            </section>
        </div>
    );
}
