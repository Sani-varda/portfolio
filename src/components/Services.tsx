"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Globe, Settings, Database, Workflow, Calendar,
  Bot, MessageCircle, Mic, Star, Megaphone,
  Share2, TrendingUp, Rocket, BarChart, Crown, CheckCircle2,
  Bookmark, Heart, ArrowRight
} from "lucide-react";
import Marquee from "react-fast-marquee";
import ScrollRevealText from "@/components/ScrollRevealText";

const CORE_SERVICES = [
  {
    id: "web-dev",
    title: "Web Development",
    price: "₹15,000+",
    tag: "Web",
    description: "Custom business websites with lead capture forms, mobile-first design, and full SEO setup. Delivered in 7–14 days with CMS integration.",
    features: ["5-page responsive site", "Lead capture forms", "SEO on-page setup", "Mobile-first design"],
    icon: Globe,
    color: "from-steel-blue-500 to-steel-blue-700",
    bg: "bg-steel-blue-900/40",
    img: "/services/Web_Development_Custom_business_websites_202605171644.jpeg",
  },
  {
    id: "cms-int",
    title: "CMS Integration",
    price: "₹5,000+",
    tag: "Web",
    description: "Edit your website without a developer. We connect a headless CMS so your team can update content independently. Includes editor training.",
    features: ["Headless CMS setup", "No-code editor", "Admin training", "Content workflows"],
    icon: Settings,
    color: "from-steel-blue-500 to-steel-blue-700",
    bg: "bg-steel-blue-900/40",
    img: "/services/CMS_Integration_Edit_your_website_202605171650.jpeg",
  },
  {
    id: "notion-crm",
    title: "Notion CRM",
    price: "₹5,000+",
    tag: "CRM",
    description: "A complete lead management system inside Notion — with deal pipeline, lead scoring, activity logs, and analytics dashboards.",
    features: ["Deal pipeline view", "Lead scoring", "Activity logs", "Analytics dashboard"],
    icon: Database,
    color: "from-steel-blue-500 to-steel-blue-600",
    bg: "bg-steel-blue-900/40",
    img: "/services/Notion_CRM_A_complete_lead_202605171653.jpeg",
  },
  {
    id: "auto-agents",
    title: "Automation Agents",
    price: "₹15,000+",
    tag: "Automation",
    description: "N8N & Python workflows that automate business processes end-to-end — from lead intake to CRM updates and follow-ups.",
    features: ["N8N workflows", "Python scripts", "CRM sync", "Error monitoring"],
    icon: Workflow,
    color: "from-steel-blue-500 to-steel-blue-600",
    bg: "bg-steel-blue-900/40",
    img: "/services/ChatGPT Image May 17, 2026, 05_17_22 PM.png",
  },
  {
    id: "appt-handler",
    title: "Appointment Handler",
    price: "₹5,000+",
    tag: "Automation",
    description: "Fully automated booking system with calendar sync, reminders via WhatsApp/SMS, rescheduling flows, and no-show follow-ups.",
    features: ["Calendar sync", "WhatsApp reminders", "Rescheduling flow", "No-show follow-ups"],
    icon: Calendar,
    color: "from-steel-blue-500 to-steel-blue-700",
    bg: "bg-steel-blue-900/40",
    img: "/services/Appointment_Handler_Fully_automated_booking_202605171702.jpeg",
  },
  {
    id: "ai-chatbot",
    title: "AI Chatbot",
    price: "₹12,000+",
    tag: "AI Agent",
    description: "GPT-4o powered chatbot trained on your business data. Answers FAQs, qualifies leads, and books appointments 24/7 on your website.",
    features: ["GPT-4o powered", "RAG knowledge base", "Lead qualification", "Appointment booking"],
    icon: Bot,
    color: "from-steel-blue-500 to-steel-blue-700",
    bg: "bg-steel-blue-900/40",
    img: "/services/ChatGPT Image May 17, 2026, 05_09_26 PM.png",
  },
  {
    id: "wa-chatbot",
    title: "WhatsApp Chatbot",
    price: "₹12,000+",
    tag: "AI Agent",
    description: "24/7 WhatsApp AI assistant that handles FAQs, sends pricing, captures leads, and books appointments — all inside WhatsApp.",
    features: ["24/7 availability", "Lead capture", "Pricing automation", "Booking integration"],
    icon: MessageCircle,
    color: "from-steel-blue-500 to-steel-blue-600",
    bg: "bg-steel-blue-900/40",
    img: "/services/ChatGPT Image May 17, 2026, 05_06_15 PM.png",
  },
  {
    id: "voice-agent",
    title: "Voice AI Agent",
    price: "₹18,000+",
    tag: "AI Agent",
    description: "Sub-1-second latency AI voice agent that handles inbound & outbound calls, qualifies leads, and pushes call transcripts directly to your CRM.",
    features: ["Sub-1s latency", "Inbound & outbound", "CRM transcripts", "Lead qualification"],
    icon: Mic,
    color: "from-steel-blue-500 to-steel-blue-600",
    bg: "bg-steel-blue-900/40",
    badge: "TOP",
    img: "/services/Voice_AI_Agent_Sub-1-second_latency_202605171714.jpeg",
  },
  {
    id: "review-engine",
    title: "Review Engine",
    price: "₹5,000+",
    tag: "Automation",
    description: "Automated post-service review requests via WhatsApp, SMS, and Email. Happy customers get routed to Google; unhappy ones trigger alerts.",
    features: ["Multi-channel outreach", "Sentiment routing", "Google Reviews boost", "Alert system"],
    icon: Star,
    color: "from-steel-blue-500 to-steel-blue-600",
    bg: "bg-steel-blue-900/40",
    img: "/services/ChatGPT Image May 17, 2026, 05_20_56 PM.png",
  },
  {
    id: "google-ads",
    title: "Google Ads",
    price: "₹12,000+/mo",
    tag: "Advertising",
    description: "High-converting Google Search & Display campaigns managed end-to-end — keyword research, ad copy, bid strategy, and weekly reporting.",
    features: ["Keyword research", "Ad copywriting", "Bid management", "Weekly reports"],
    icon: Megaphone,
    color: "from-steel-blue-500 to-steel-blue-700",
    bg: "bg-steel-blue-900/40",
    badge: "NEW",
    img: "/services/Google_Ads_High-converting_Google_Search_202605171722.jpeg",
  },
  {
    id: "meta-ads",
    title: "Meta Ads",
    price: "₹12,000+/mo",
    tag: "Advertising",
    description: "Performance-focused Meta (Facebook & Instagram) ad campaigns with audience targeting, creative testing, and ROAS optimization.",
    features: ["Audience targeting", "Creative testing", "ROAS optimization", "Retargeting funnels"],
    icon: Share2,
    color: "from-steel-blue-500 to-steel-blue-700",
    bg: "bg-steel-blue-900/40",
    badge: "NEW",
    img: "/services/Meta_Ads_Performance-focused_Meta_(Facebook_202605171723.jpeg",
  },
  {
    id: "perf-opt",
    title: "Performance Optimization",
    price: "₹10,000+/mo",
    tag: "Growth",
    description: "Data-driven, ongoing optimization of your ads, funnels, website speed, and automations — continuously improving your ROI month over month.",
    features: ["Funnel optimization", "Ad A/B testing", "Site speed", "Monthly strategy call"],
    icon: TrendingUp,
    color: "from-steel-blue-500 to-steel-blue-600",
    bg: "bg-steel-blue-900/40",
    badge: "NEW",
    img: "/services/Performance_Optimization_Data-driven,_ongoing_optimization_202605171723.jpeg",
  },
];

const BUNDLES = [
  {
    id: "starter",
    title: "Starter Pack",
    subtitle: "Launch your digital presence",
    features: [
      "Web Development (5-page site)",
      "WhatsApp Chatbot (FAQ + lead capture)",
      "Notion CRM (complete setup)",
      "Appointment Handler (reminders + booking)",
    ],
    bonus: "30-day support | Setup & admin training",
    setup: "7–12 DAYS",
    price: "₹20,000+",
    icon: Rocket,
    featured: false,
  },
  {
    id: "growth",
    title: "Growth Pack",
    subtitle: "Automate & accelerate your lead pipeline",
    features: [
      "Everything in Starter",
      "AI Chatbot (GPT-4o + RAG knowledge base)",
      "Automation Agents (3 N8N workflows)",
      "CMS Integration (edit your site yourself)",
      "Review Engine (automated Google reviews)",
      "Email & SMS drip campaigns",
    ],
    bonus: "30-day support | Team training | Analytics setup",
    setup: "15 DAYS",
    price: "₹35,000+",
    icon: BarChart,
    featured: true,
    badge: "MOST POPULAR",
  },
  {
    id: "full-engine",
    title: "Full Engine Pack",
    subtitle: "Complete done-for-you AI growth system",
    features: [
      "Everything in Growth Pack",
      "Google Ads Management",
      "Meta Ads Management",
      "Performance Optimization",
      "Advanced Automations (5+ workflows)",
      "Priority Support & Monthly Strategy Call",
    ],
    bonus: "Priority support | Monthly strategy call",
    setup: "14 DAYS",
    price: "₹50,000+",
    icon: Crown,
    featured: false,
  },
];

type Service = typeof CORE_SERVICES[0];

function ServiceCard({ service }: { service: Service }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  return (
    <div className="h-[380px] w-full [perspective:1000px]">
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        style={{ transformStyle: "preserve-3d", WebkitTransformStyle: "preserve-3d" }}
        className="relative w-full h-full"
      >
        {/* FRONT FACE (Full-size background image with elegant text overlay) */}
        <div
          style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
          className={`absolute inset-0 w-full h-full rounded-3xl border border-steel-blue-100 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer group ${
            isFlipped ? "z-10 pointer-events-none" : "z-20 pointer-events-auto"
          }`}
          onClick={() => setIsFlipped(true)}
        >
          {/* Full-size background image and dark gradient overlay */}
          <div className="absolute inset-0 z-0">
            <img
              src={service.img}
              alt={service.title}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              loading="lazy"
            />
            {/* Rich dark gradient to guarantee text is perfectly readable */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/20 z-10 transition-all duration-300 group-hover:from-black/100 group-hover:via-black/65" />
          </div>

          {/* Badge Overlay */}
          {service.badge && (
            <span className="absolute top-4 right-4 px-2.5 py-1 bg-steel-blue-500 text-white text-[10px] font-bold uppercase tracking-wider rounded-full z-20 shadow-lg">
              {service.badge}
            </span>
          )}

          {/* Overlapping Text & Actions Content */}
          <div className="relative z-20 flex flex-col h-full justify-between p-5 md:p-6 mt-auto pointer-events-none">
            <div className="flex flex-col mt-auto">
              <p className="text-[10px] font-extrabold uppercase tracking-widest text-steel-blue-300 mb-1.5">{service.tag}</p>
              <h4 className="text-lg font-bold mb-2 text-white tracking-tight leading-snug">{service.title}</h4>
              <p className="text-xs text-slate-200/90 leading-relaxed line-clamp-3">{service.description}</p>
            </div>

            <div className="mt-5 pt-4 flex items-center justify-between border-t border-white/15 pointer-events-auto">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsFlipped(true);
                }}
                className="text-xs font-bold text-white flex items-center gap-1.5 hover:text-steel-blue-300 transition-colors"
              >
                Learn Details <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <div className="flex gap-1.5">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setBookmarked(!bookmarked);
                  }}
                  className={`w-[30px] h-[30px] rounded-lg flex items-center justify-center border transition-all ${
                    bookmarked
                      ? "border-steel-blue-400 bg-steel-blue-500/30 text-white"
                      : "border-white/10 bg-white/5 hover:border-white/30 hover:bg-white/15 text-white/70 hover:text-white"
                  }`}
                >
                  <Bookmark className="w-3 h-3" fill={bookmarked ? "currentColor" : "none"} />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setLiked(!liked);
                  }}
                  className={`w-[30px] h-[30px] rounded-lg flex items-center justify-center border transition-all ${
                    liked
                      ? "border-steel-blue-400 bg-steel-blue-500/30 text-white"
                      : "border-white/10 bg-white/5 hover:border-white/30 hover:bg-white/15 text-white/70 hover:text-white"
                  }`}
                >
                  <Heart className="w-3 h-3" fill={liked ? "currentColor" : "none"} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* BACK FACE (Deep corporate dark blue background, white text) */}
        <div
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
          className={`absolute inset-0 w-full h-full bg-gradient-to-br from-steel-blue-800 to-steel-blue-900 rounded-3xl border border-steel-blue-700/50 p-5 md:p-6 shadow-2xl flex flex-col justify-between overflow-hidden ${
            isFlipped ? "z-20 pointer-events-auto" : "z-10 pointer-events-none"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Ambient background glow inside the card */}
          <div className="absolute inset-0 bg-gradient-to-br from-steel-blue-800 via-steel-blue-900 to-steel-blue-950 opacity-100 pointer-events-none" />

          <div className="relative z-10 flex flex-col h-full justify-between">
            {/* Header info */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[9px] font-bold uppercase tracking-widest text-steel-blue-300">{service.tag}</span>
                <span className="text-xs font-black text-steel-blue-200">{service.price}</span>
              </div>
              <h4 className="text-base font-bold text-white mb-3">{service.title}</h4>

              {/* Features list */}
              <ul className="space-y-2">
                {service.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-steel-blue-100 leading-normal">
                    <CheckCircle2 className="w-3.5 h-3.5 text-steel-blue-400 shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Back action buttons */}
            <div className="mt-4 pt-4 border-t border-white/10 flex flex-col gap-2">
              <a
                href="mailto:imsunnystark@gmail.com"
                className="w-full py-2 bg-white hover:bg-steel-blue-50 text-steel-blue-900 text-xs font-bold rounded-xl text-center transition-all hover:scale-[1.02] active:scale-[0.98] shadow-md shadow-white/5 flex items-center justify-center gap-1.5"
              >
                Get Service <ArrowRight className="w-3 h-3" />
              </a>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsFlipped(false);
                }}
                className="w-full py-1.5 bg-white/5 hover:bg-white/10 text-white/70 hover:text-white text-[11px] font-semibold rounded-xl border border-white/5 transition-all text-center pointer-events-auto"
              >
                Go Back
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Services() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  return (
    <>
      <section className="relative z-20 bg-transparent py-24 md:py-36 px-4 md:px-8 lg:px-12 overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">

          {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-4 text-steel-blue-900">
            Enterprise-Grade{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-steel-blue-500 to-steel-blue-700">
              AI Automation
            </span>{" "}
            Services
          </h2>
          <ScrollRevealText
            text="As a leading AI Software Agency, ML Arc builds Web Platforms, Autonomous Chat & Voice Agents, and data-driven Digital Advertising solutions that accelerate your business growth."
            className="text-steel-blue-600 text-lg md:text-xl max-w-3xl mx-auto justify-center text-center"
          />
        </motion.div>

        {/* Divider */}
        <div className="flex items-center gap-4 mb-10">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-steel-blue-500/20" />
          <h3 className="text-sm font-bold tracking-widest uppercase text-steel-blue-500/60">Our Core Services</h3>
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-steel-blue-500/20" />
        </div>

        {/* Product-style grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 mb-32">
          {CORE_SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        {/* Growth Pack Bundles */}
        <div>
          <div className="flex items-center gap-4 mb-12">
            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-steel-blue-500/30" />
            <h3 className="text-2xl font-bold tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-r from-steel-blue-500 to-steel-blue-700">
              Growth Pack Bundles
            </h3>
            <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-steel-blue-500/30" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {BUNDLES.map((bundle, index) => (
              <motion.div
                key={bundle.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative p-8 rounded-3xl border flex flex-col h-full transition-all duration-300 hover:-translate-y-2
                  ${bundle.featured
                    ? "bg-steel-blue-500 border-steel-blue-500 shadow-2xl shadow-steel-blue-900/40 text-white"
                    : "bg-white border-steel-blue-100 hover:border-steel-blue-400 shadow-md hover:shadow-xl text-steel-blue-900"}`}
              >
                {bundle.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-steel-blue-900 text-white text-xs font-bold tracking-wider uppercase rounded-full shadow-lg">
                    {bundle.badge}
                  </div>
                )}

                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${bundle.featured ? "bg-white/20 text-white" : "bg-steel-blue-50 text-steel-blue-500"}`}>
                    <bundle.icon className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className={`text-2xl font-bold ${bundle.featured ? "text-white" : "text-steel-blue-900"}`}>{bundle.title}</h4>
                    <p className={`text-sm ${bundle.featured ? "text-steel-blue-100" : "text-steel-blue-500"}`}>{bundle.subtitle}</p>
                  </div>
                </div>

                <div className="flex-grow">
                  <ul className="space-y-3 mb-8">
                    {bundle.features.map((feature, i) => (
                      <li key={i} className={`flex items-start gap-3 text-sm ${bundle.featured ? "text-steel-blue-100" : "text-steel-blue-600"}`}>
                        <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${bundle.featured ? "text-white" : "text-steel-blue-500"}`} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto">
                  <div className={`p-4 rounded-xl border mb-6 text-center ${bundle.featured ? "bg-white/10 border-white/20" : "bg-steel-blue-50/50 border-steel-blue-100"}`}>
                    <p className={`text-xs uppercase tracking-wider font-bold mb-1 ${bundle.featured ? "text-steel-blue-200" : "text-steel-blue-500"}`}>Bonus included</p>
                    <p className={`text-sm ${bundle.featured ? "text-white" : "text-steel-blue-700"}`}>{bundle.bonus}</p>
                  </div>

                  <div className={`flex items-end justify-between pt-6 border-t ${bundle.featured ? "border-white/20" : "border-steel-blue-100"}`}>
                    <div>
                      <p className={`text-xs uppercase tracking-wider mb-1 ${bundle.featured ? "text-steel-blue-200" : "text-steel-blue-400"}`}>Setup Time</p>
                      <p className={`font-semibold ${bundle.featured ? "text-white" : "text-steel-blue-800"}`}>{bundle.setup}</p>
                    </div>
                    <div className="text-right">
                      <p className={`text-xs uppercase tracking-wider mb-1 ${bundle.featured ? "text-steel-blue-200" : "text-steel-blue-400"}`}>Starting At</p>
                      <p className={`text-3xl font-bold font-mono ${bundle.featured ? "text-white" : "text-steel-blue-600"}`}>{bundle.price}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        </div>
      </section>


    <section className="bg-steel-blue-500 py-16 md:py-24 border-y border-steel-blue-500 overflow-hidden relative">
      {/* Edge fade-outs */}
      <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-steel-blue-500 to-transparent z-10" />
      <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-steel-blue-500 to-transparent z-10" />

      <div className="flex flex-col gap-6">
        {/* Top metadata row */}
        <div className="flex justify-between px-8 md:px-16 text-white/50 text-[10px] md:text-xs font-mono tracking-widest uppercase mb-4">
          <span>ML Arc Agency</span>
          <span>AI Automation</span>
          <span>mlarc.vercel.app</span>
        </div>

        {/* Scrolling CTA marquee — row 1 */}
        {mounted && (
          <Marquee speed={80} gradient={false} autoFill={true} className="overflow-hidden">
            <div className="flex items-center">
              <h2 className="text-[70px] md:text-[110px] leading-none font-bold tracking-tighter text-white pr-16 select-none">
                Build your AI Growth Engine
              </h2>
            </div>
          </Marquee>
        )}

        {/* Scrolling CTA marquee — row 2, slower + reversed + dimmed */}
        {mounted && (
          <Marquee speed={50} gradient={false} autoFill={true} direction="right" className="overflow-hidden">
            <div className="flex items-center">
              <h2 className="text-[40px] md:text-[70px] leading-none font-bold tracking-tighter text-white/30 pr-16 select-none">
                Automate — Scale — Dominate
              </h2>
            </div>
          </Marquee>
        )}

        {/* CTA Button row */}
        <div className="flex items-center justify-center gap-4 pt-6 px-8 z-20 relative">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-steel-blue-500 text-white font-bold text-lg rounded-full hover:bg-steel-blue-700 transition-all shadow-2xl shadow-steel-blue-900/20 hover:scale-105"
          >
            Get Started <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
    </>
  );
}
