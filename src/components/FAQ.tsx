"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const FAQS = [
  {
    q: "What services does ML Arc offer?",
    a: "ML Arc offers AI chatbots, voice AI agents, WhatsApp automation, custom web development, Google and Meta Ads management, Notion CRM setup, appointment automation, review engines, and ongoing performance optimization — all delivered as done-for-you systems.",
  },
  {
    q: "How long does it take to deliver a project?",
    a: "Most projects go live in 7–14 days. Complex automation systems or custom voice AI agents may take up to 3 weeks depending on scope. We move fast without sacrificing quality.",
  },
  {
    q: "Does ML Arc offer a money-back guarantee?",
    a: "Yes. We offer a 90-day results guarantee. If you don't see measurable improvement in your target metric, we continue working for free until you do. Your success is the only metric that matters.",
  },
  {
    q: "What is the starting price for AI chatbot development?",
    a: "AI chatbot development starts at ₹12,000. WhatsApp chatbots also start at ₹12,000, and voice AI agents start at ₹18,000. All prices are one-time setup fees unless stated otherwise.",
  },
  {
    q: "Can ML Arc build a website and automate my business in one package?",
    a: "Yes. Our Growth Pack Bundles combine web development, AI chatbots, CRM setup, and automation into a single discounted package — everything you need to launch a fully automated digital presence.",
  },
  {
    q: "Does ML Arc work with businesses outside India?",
    a: "Yes. ML Arc serves businesses in India, the United States, the United Kingdom, and Australia. All communication is in English. Pricing is in INR but can be quoted in USD or GBP on request.",
  },
  {
    q: "What technology does ML Arc use for AI agents?",
    a: "We use GPT-4o for chatbots, RAG (Retrieval-Augmented Generation) architecture for grounding AI in your data, sub-1-second latency voice models for voice AI, and N8N + Python for workflow automation.",
  },
  {
    q: "Who founded ML Arc?",
    a: "ML Arc was founded by Sani Varada — a Software Engineer with a B.Tech in CSE and a background as a Financial Analyst and Forex Trader. This rare combination of quantitative precision and engineering skill powers every system we build.",
  },
];

function FAQItem({ question, answer, index }: { question: string; answer: string; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="border-b border-steel-blue-100 last:border-0"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-start justify-between gap-4 py-6 text-left group"
        aria-expanded={open}
      >
        <span className="text-lg font-semibold text-steel-blue-900 group-hover:text-steel-blue-600 transition-colors leading-snug">
          {question}
        </span>
        <span className="shrink-0 mt-0.5 w-7 h-7 rounded-full border border-steel-blue-200 flex items-center justify-center text-steel-blue-400 group-hover:border-steel-blue-500 group-hover:text-steel-blue-500 group-hover:shadow-[0_0_10px_rgba(89,114,141,0.05)] transition-all">
          {open ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-base md:text-lg text-steel-blue-700 leading-relaxed max-w-3xl">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  return (
    <section
      id="faq"
      aria-label="Frequently Asked Questions"
      className="bg-transparent py-24 md:py-36 px-4 md:px-8"
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-steel-blue-900 leading-[1.1] mb-4">
            Frequently asked questions
          </h2>
          <p className="text-lg md:text-xl text-steel-blue-600">
            Everything you need to know before reaching out. Can&apos;t find your answer?{" "}
            <a href="mailto:imsunnystark@gmail.com" className="text-steel-blue-500 font-semibold hover:underline">
              Email us directly.
            </a>
          </p>
        </motion.div>

        {/* FAQ accordion */}
        <div className="bg-white rounded-3xl border border-steel-blue-100 px-6 md:px-10 shadow-md">
          {FAQS.map((faq, i) => (
            <FAQItem key={i} question={faq.q} answer={faq.a} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

