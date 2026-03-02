"use client";

import Link from "next/link";
import { ArrowRight, Shield, Users, Clock, Sparkles } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import PricingCards from "@/components/PricingCards";

export default function PricingContent() {
    return (
        <div className="pt-28 pb-16 noise-overlay">
            <section className="max-w-6xl mx-auto px-6">
                <FadeIn className="text-center mb-16">
                    <span className="text-neon-red text-sm font-medium tracking-widest uppercase mb-4 block">
                        Limited Spots Available
                    </span>
                    <h1 className="font-display text-4xl md:text-6xl font-bold mb-4">
                        Choose Your <span className="gradient-text">Plan</span>
                    </h1>
                    <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                        All prices in CAD (Canadian Dollars). Secure your spot in our inaugural cohort.
                    </p>
                </FadeIn>

                <PricingCards />

                {/* Trust signals */}
                <FadeIn delay={0.4} className="mt-16">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
                        {[
                            { icon: Shield, label: "Canadian-Registered Academy" },
                            { icon: Users, label: "Small Cohort, Personal Attention" },
                            { icon: Clock, label: "Flexible Installments via Stripe" },
                            { icon: Sparkles, label: "Lifetime Community Access" },
                        ].map((item) => (
                            <div key={item.label} className="flex items-center gap-3 px-4 py-3 rounded-xl glass">
                                <item.icon className="w-4 h-4 text-neon-green shrink-0" />
                                <span className="text-xs text-gray-300">{item.label}</span>
                            </div>
                        ))}
                    </div>
                </FadeIn>

                {/* Final CTA */}
                <FadeIn delay={0.5} className="mt-20 text-center">
                    <div className="glass-card rounded-2xl p-10 max-w-3xl mx-auto">
                        <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
                            Ready to take the <span className="neon-text-red">Bato</span> toward the <span className="neon-text-blue">global Bay</span>?
                        </h2>
                        <p className="text-gray-400 mb-6">Join our first cohort and shape your future.</p>
                        <Link
                            href="#"
                            className="btn-neon inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-neon-red via-neon-blue to-neon-green text-white font-bold text-lg"
                        >
                            Secure Your Spot Now <ArrowRight className="w-5 h-5" />
                        </Link>
                        <p className="mt-4 text-xs text-gray-500">🇨🇦 Registered in Canada • Secure payments via Stripe</p>
                    </div>
                </FadeIn>
            </section>
        </div>
    );
}
