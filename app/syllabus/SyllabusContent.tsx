"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import SyllabusTimeline from "@/components/SyllabusTimeline";

export default function SyllabusContent() {
    return (
        <div className="pt-28 pb-16 noise-overlay">
            <section className="max-w-6xl mx-auto px-6">
                <FadeIn className="text-center mb-16">
                    <span className="text-neon-blue text-sm font-medium tracking-widest uppercase mb-4 block">
                        8-Week Intensive
                    </span>
                    <h1 className="font-display text-4xl md:text-6xl font-bold mb-4">
                        Complete <span className="gradient-text">Syllabus</span>
                    </h1>
                    <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                        From Python fundamentals to deploying autonomous AI agents — everything you need to become a practical AI engineer.
                    </p>
                </FadeIn>

                <SyllabusTimeline />

                <FadeIn delay={0.3} className="mt-16 text-center">
                    <Link
                        href="/pricing"
                        className="btn-neon inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-neon-red to-neon-blue text-white font-semibold text-lg"
                    >
                        Join the Bootcamp <ArrowRight className="w-5 h-5" />
                    </Link>
                </FadeIn>
            </section>
        </div>
    );
}
