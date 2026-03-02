"use client";

import { motion } from "framer-motion";
import { Check, Star, Sparkles, Shield, CreditCard } from "lucide-react";
import FadeIn, { StaggerContainer, StaggerItem } from "@/components/FadeIn";

const plans = [
  {
    name: "Early Bird",
    subtitle: "First Batch Only – Very Limited",
    price: "219",
    description: "Secure your spot in the inaugural cohort",
    features: [
      "8-week intensive bootcamp",
      "All course materials & resources",
      "Access to private community",
      "Weekly live sessions",
      "Build 8 real projects",
      "Certificate of completion",
    ],
    popular: false,
    gradient: "from-neon-red to-neon-blue",
  },
  {
    name: "Regular",
    subtitle: "Standard Access",
    price: "269",
    description: "Full access to all bootcamp features",
    features: [
      "Everything in Early Bird",
      "Priority support",
      "Extended project feedback",
      "Career guidance session",
      "LinkedIn profile review",
      "Job referral network",
    ],
    popular: true,
    gradient: "from-neon-blue to-neon-green",
  },
  {
    name: "Premium",
    subtitle: "1:1 Mentorship",
    price: "319",
    description: "Maximum support for rapid growth",
    features: [
      "Everything in Regular",
      "1:1 portfolio review",
      "Custom OpenClaw skill development",
      "Weekly 1:1 calls",
      "Personalized career roadmap",
      "Lifetime community access",
    ],
    popular: false,
    gradient: "from-neon-green to-neon-red",
  },
];

export default function PricingCards() {
  return (
    <div>
      <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto" staggerDelay={0.15}>
        {plans.map((plan) => (
          <StaggerItem key={plan.name}>
            <motion.div
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className={`relative ${plan.popular ? "md:-mt-4" : ""}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <div className="flex items-center gap-1 px-4 py-1.5 rounded-full bg-gradient-to-r from-neon-blue to-neon-green text-white text-xs font-medium shadow-lg shadow-neon-blue/20">
                    <Star className="w-3 h-3" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className={`relative h-full glass-card rounded-2xl p-7 ${plan.popular ? "border-neon-blue/50" : ""}`}>
                {plan.popular && (
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-neon-blue/10 to-neon-green/10 pointer-events-none" />
                )}

                <div className="relative z-10">
                  <div className="text-center mb-5">
                    <h3 className="text-lg font-bold text-white mb-0.5">{plan.name}</h3>
                    <p className="text-xs text-gray-400">{plan.subtitle}</p>
                  </div>

                  <div className="text-center mb-5">
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-4xl font-bold gradient-text">${plan.price}</span>
                      <span className="text-gray-500 text-sm">CAD</span>
                    </div>
                    <p className="text-xs text-gray-400 mt-1.5">{plan.description}</p>
                  </div>

                  <ul className="space-y-2.5 mb-6">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-neon-green shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    className={`w-full py-3.5 rounded-full font-semibold text-sm transition-all ${plan.popular
                      ? `bg-gradient-to-r ${plan.gradient} text-white hover:scale-[1.03] hover:shadow-lg hover:shadow-neon-blue/20`
                      : "glass border border-gray-600/50 text-gray-300 hover:border-neon-blue/50 hover:text-neon-blue"
                      }`}
                  >
                    {plan.name === "Early Bird" ? "Secure Early Bird Spot" : "Get Started"}
                  </button>

                  <div className="flex items-center justify-center gap-1.5 mt-3 text-[10px] text-gray-500">
                    <Shield className="w-3 h-3" />
                    Secure checkout via Stripe
                  </div>
                </div>

                <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl ${plan.gradient} opacity-10 rounded-tr-2xl rounded-bl-3xl`} />
              </div>
            </motion.div>
          </StaggerItem>
        ))}
      </StaggerContainer>

      <FadeIn delay={0.4} className="mt-10 text-center">
        <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass text-sm text-gray-400">
          <CreditCard className="w-4 h-4 text-neon-blue" />
          Flexible installments via Stripe • Secure payments
        </div>
      </FadeIn>
    </div>
  );
}
