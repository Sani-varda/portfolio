"use client";

import { motion } from "framer-motion";
import {
  Brain, Zap, ShieldCheck, TrendingUp, Clock, Users,
  ArrowRight
} from "lucide-react";
import ScrollRevealText from "@/components/ScrollRevealText";

const LEFT_REASONS = [
  {
    icon: Brain,
    title: "Finance + AI Expertise",
    text: "Founded by a Financial Analyst & Software Engineer, we bring quantitative precision to every AI solution — building systems designed to maximise ROI, not just function.",
  },
  {
    icon: Zap,
    title: "7–14 Day Delivery",
    text: "We move fast without sacrificing quality. Most projects go live in under two weeks, so you start generating value before your competitors even finish briefing their agency.",
  },
  {
    icon: ShieldCheck,
    title: "Zero-Hallucination AI",
    text: "Our RAG architecture grounds every AI response in your proprietary data — no guesswork, no made-up answers, only accurate information that speaks in your brand's voice.",
  },
];

const RIGHT_REASONS = [
  {
    icon: TrendingUp,
    title: "Measurable, Guaranteed ROI",
    text: "We offer a 90-day results guarantee. If you don't see measurable improvement in your target metric, we work for free until you do. Your success is the only metric that matters.",
  },
  {
    icon: Clock,
    title: "24/7 Autonomous Operations",
    text: "Our agents never sleep. Voice AI answers calls at 2 AM, chatbots qualify leads on weekends, and automations keep your pipeline moving even when your team is offline.",
  },
  {
    icon: Users,
    title: "Dedicated Partnership",
    text: "You get direct access to the engineer building your system — no account managers, no hand-offs. We become an extension of your team and stay invested in your growth long-term.",
  },
];

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.15, duration: 0.5 },
  }),
};

const rightItemVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.15, duration: 0.5 },
  }),
};

export default function WhyUs() {
  return (
    <section className="bg-transparent py-24 md:py-36 px-4 md:px-8 overflow-hidden relative">
      <div className="max-w-7xl mx-auto relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-4"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-steel-blue-900">
            Why ML Arc?
          </h2>
        </motion.div>

        {/* Decorative divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <div className="h-[1px] w-24 bg-steel-blue-100" />
          <div className="w-2 h-2 rounded-full bg-steel-blue-500 shadow-[0_0_10px_rgba(89,114,141,0.8)]" />
          <div className="h-[1px] w-24 bg-steel-blue-200" />
        </motion.div>

        <ScrollRevealText
          text="We combine the precision of quantitative finance with the power of modern AI to engineer unfair advantages for ambitious businesses."
          className="text-center text-steel-blue-600 italic text-xl md:text-2xl max-w-3xl mx-auto mb-20 justify-center text-center font-medium"
        />

        {/* Three-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-12 lg:gap-8 items-center">

          {/* Left column */}
          <div className="space-y-12">
            {LEFT_REASONS.map((reason, i) => (
              <motion.div
                key={reason.title}
                custom={i}
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex items-start gap-6 group"
              >
                {/* Icon circle */}
                <div className="shrink-0 w-16 h-16 rounded-full border-2 border-steel-blue-100 bg-steel-blue-50/50 flex items-center justify-center shadow-sm group-hover:border-steel-blue-500 group-hover:bg-steel-blue-500 transition-all duration-300">
                  <reason.icon className="w-7 h-7 text-steel-blue-500 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-steel-blue-900 mb-2">{reason.title}</h4>
                  <p className="text-base text-steel-blue-700 leading-relaxed">{reason.text}</p>
                  <button className="mt-2 flex items-center gap-1 text-sm font-semibold text-steel-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn more <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Center focal element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="relative w-48 h-48 lg:w-64 lg:h-64">
              {/* Outer glow ring */}
              <div className="absolute inset-0 rounded-full bg-steel-blue-500/5 animate-pulse blur-2xl" />
              {/* Middle ring */}
              <div className="absolute inset-4 rounded-full border-2 border-dashed border-steel-blue-200 animate-spin" style={{ animationDuration: "20s" }} />
              {/* Inner card */}
              <div className="absolute inset-8 rounded-full bg-white shadow-xl shadow-steel-blue-900/10 flex flex-col items-center justify-center border border-steel-blue-100">
                {/* Abstract AI brain SVG */}
                <svg viewBox="0 0 120 120" className="w-24 h-24" fill="none">
                  {/* Outer circle */}
                  <circle cx="60" cy="60" r="55" stroke="#d0d6df" strokeWidth="2" strokeOpacity="0.3" />
                  {/* Neural nodes */}
                  <circle cx="60" cy="20" r="6" fill="#28384a" />
                  <circle cx="100" cy="45" r="6" fill="#7b8ba0" />
                  <circle cx="100" cy="75" r="6" fill="#28384a" />
                  <circle cx="60" cy="100" r="6" fill="#7b8ba0" />
                  <circle cx="20" cy="75" r="6" fill="#28384a" />
                  <circle cx="20" cy="45" r="6" fill="#7b8ba0" />
                  {/* Center node */}
                  <circle cx="60" cy="60" r="10" fill="#28384a" />
                  <circle cx="60" cy="60" r="6" fill="#ffffff" />
                  {/* Connection lines */}
                  <line x1="60" y1="26" x2="60" y2="50" stroke="#b3becb" strokeWidth="1.5" />
                  <line x1="94" y1="48" x2="70" y2="56" stroke="#b3becb" strokeWidth="1.5" />
                  <line x1="94" y1="72" x2="70" y2="64" stroke="#b3becb" strokeWidth="1.5" />
                  <line x1="60" y1="94" x2="60" y2="70" stroke="#b3becb" strokeWidth="1.5" />
                  <line x1="26" y1="72" x2="50" y2="64" stroke="#b3becb" strokeWidth="1.5" />
                  <line x1="26" y1="48" x2="50" y2="56" stroke="#b3becb" strokeWidth="1.5" />
                  {/* Cross connections */}
                  <line x1="60" y1="20" x2="100" y2="45" stroke="#eceef2" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="100" y1="45" x2="100" y2="75" stroke="#eceef2" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="100" y1="75" x2="60" y2="100" stroke="#eceef2" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="60" y1="100" x2="20" y2="75" stroke="#eceef2" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="20" y1="75" x2="20" y2="45" stroke="#eceef2" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="20" y1="45" x2="60" y2="20" stroke="#eceef2" strokeWidth="1" strokeDasharray="3 3" />
                </svg>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-2 -right-2 bg-steel-blue-500 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-lg">
                AI First
              </div>
              <div className="absolute -bottom-2 -left-2 bg-white border border-steel-blue-200 text-steel-blue-900 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-lg">
                ROI Focused
              </div>
            </div>
          </motion.div>

          {/* Right column — icons on right */}
          <div className="space-y-12">
            {RIGHT_REASONS.map((reason, i) => (
              <motion.div
                key={reason.title}
                custom={i}
                variants={rightItemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-col lg:flex-row-reverse lg:text-right items-start lg:items-start gap-6 group"
              >
                {/* Icon circle */}
                <div className="shrink-0 w-16 h-16 rounded-full border-2 border-steel-blue-100 bg-steel-blue-50/50 flex items-center justify-center shadow-sm group-hover:border-steel-blue-500 group-hover:bg-steel-blue-500 transition-all duration-300">
                  <reason.icon className="w-7 h-7 text-steel-blue-500 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-steel-blue-900 mb-2">{reason.title}</h4>
                  <p className="text-base text-steel-blue-700 leading-relaxed">{reason.text}</p>
                  <div className="flex lg:justify-end mt-2">
                    <button className="flex items-center gap-1 text-sm font-semibold text-steel-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowRight className="w-4 h-4 lg:rotate-180" /> Learn more
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

        {/* Bottom CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="mailto:imsunnystark@gmail.com"
            className="px-8 py-4 bg-steel-blue-500 text-white font-bold rounded-full hover:bg-steel-blue-700 transition-colors shadow-[0_0_20px_rgba(89,114,141,0.2)] flex items-center gap-2 group"
          >
            Book a Free AI Audit <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="https://mlarc.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 border border-steel-blue-200 text-steel-blue-600 font-semibold rounded-full hover:border-steel-blue-500 hover:text-steel-blue-900 hover:bg-steel-blue-50/30 transition-colors"
          >
            View Our Work
          </a>
        </motion.div>

      </div>
    </section>
  );
}
