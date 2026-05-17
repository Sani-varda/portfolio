"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle, Loader2, Mail, Phone, User, Building2, MessageSquare, ChevronDown } from "lucide-react";

const SERVICES = [
  "Web Development",
  "CMS Integration",
  "Notion CRM",
  "Automation Agents",
  "Appointment Handler",
  "AI Chatbot",
  "WhatsApp Chatbot",
  "Voice AI Agent",
  "Review Engine",
  "Google Ads",
  "Meta Ads",
  "Performance Optimization",
  "Not sure — help me decide",
];

const BUDGETS = [
  "Under ₹10,000",
  "₹10,000 – ₹25,000",
  "₹25,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "Above ₹1,00,000",
];

type FormState = "idle" | "submitting" | "success" | "error";

export default function LeadForm() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    budget: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.service) {
      alert("Please select a service.");
      return;
    }
    
    setFormState("submitting");

    try {
      // Simulate a submission delay — replace with your real API/Resend call
      await new Promise((resolve) => {
        setTimeout(() => {
          // You can simulate an error here if needed
          // reject(new Error("Failed to send"));
          resolve(true);
        }, 1800);
      });
      setFormState("success");
    } catch (error) {
      console.error("Submission error:", error);
      setFormState("error");
      setTimeout(() => setFormState("idle"), 3000);
    }
  };

  return (
    <section className="bg-transparent py-24 md:py-36 px-4 md:px-8 relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-steel-blue-900/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-steel-blue-900/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* Left — copy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >


            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-steel-blue-900 leading-[1.1] mb-6">
              Let&apos;s build something{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-steel-blue-500 via-steel-blue-600 to-steel-blue-700">
                extraordinary.
              </span>
            </h2>

            <p className="text-lg md:text-xl text-steel-blue-700 leading-relaxed mb-10">
              Tell us about your business and goals. We&apos;ll respond within 24 hours with a tailored plan — no sales pitch, no obligations.
            </p>

            {/* Trust signals */}
            <div className="space-y-4">
              {[
                "Response within 24 hours, guaranteed",
                "No contracts — month-to-month engagements",
                "90-day ROI guarantee on every project",
                "Direct access to your engineer, always",
              ].map((point) => (
                <div key={point} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-steel-blue-500 flex items-center justify-center shrink-0 shadow-[0_0_10px_rgba(89,114,141,0.2)]">
                    <CheckCircle className="w-3 h-3 text-white" />
                  </div>
                  <p className="text-base text-steel-blue-800">{point}</p>
                </div>
              ))}
            </div>

            {/* Contact direct */}
            <div className="mt-12 pt-8 border-t border-steel-blue-100">
              <p className="text-sm font-semibold uppercase tracking-widest text-steel-blue-400 mb-4">Or reach us directly</p>
              <div className="space-y-3">
                <a
                  href="mailto:imsunnystark@gmail.com"
                  className="flex items-center gap-3 text-steel-blue-600 hover:text-steel-blue-800 transition-colors text-base font-medium"
                >
                  <Mail className="w-5 h-5 text-steel-blue-400" />
                  imsunnystark@gmail.com
                </a>
                <a
                  href="https://linkedin.com/in/sani-varada-845869176"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-steel-blue-600 hover:text-steel-blue-800 transition-colors text-base font-medium"
                >
                  <Building2 className="w-5 h-5 text-steel-blue-400" />
                  linkedin.com/in/sani-varada
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="bg-white border border-steel-blue-100 rounded-3xl p-8 md:p-10 shadow-xl shadow-steel-blue-900/5">
              <AnimatePresence mode="wait">
                {formState === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center text-center py-16 gap-6"
                  >
                    <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center border border-green-500/30 shadow-lg shadow-green-500/5">
                      <CheckCircle className="w-10 h-10 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-steel-blue-900">Message received!</h3>
                    <p className="text-steel-blue-600 text-lg max-w-sm">
                      We&apos;ll review your project and reach out within 24 hours with a personalised plan.
                    </p>
                  </motion.div>
                ) : formState === "error" ? (
                  <motion.div
                    key="error"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center text-center py-16 gap-6"
                  >
                    <div className="w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/30 shadow-lg shadow-red-500/5">
                      <div className="text-3xl text-red-600 font-bold">!</div>
                    </div>
                    <h3 className="text-2xl font-bold text-steel-blue-900">Something went wrong</h3>
                    <p className="text-steel-blue-600 text-lg max-w-sm">
                      We couldn&apos;t send your message. Please try again or contact us directly via email.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* Row 1: Name + Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="relative">
                        <label htmlFor="name" className="sr-only">Full Name</label>
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-steel-blue-400 z-10" />
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Your name"
                          required
                          className="w-full pl-11 pr-4 py-3.5 bg-steel-blue-50/50 border border-steel-blue-100 rounded-xl text-steel-blue-900 placeholder:text-steel-blue-400 text-base focus:outline-none focus:ring-2 focus:ring-steel-blue-500/20 focus:border-steel-blue-400 transition"
                        />
                      </div>
                      <div className="relative">
                        <label htmlFor="email" className="sr-only">Email Address</label>
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-steel-blue-400 z-10" />
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="Email address"
                          required
                          className="w-full pl-11 pr-4 py-3.5 bg-steel-blue-50/50 border border-steel-blue-100 rounded-xl text-steel-blue-900 placeholder:text-steel-blue-400 text-base focus:outline-none focus:ring-2 focus:ring-steel-blue-500/20 focus:border-steel-blue-400 transition"
                        />
                      </div>
                    </div>

                    {/* Row 2: Phone + Company */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="relative">
                        <label htmlFor="phone" className="sr-only">Phone Number</label>
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-steel-blue-400 z-10" />
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="Phone / WhatsApp"
                          className="w-full pl-11 pr-4 py-3.5 bg-steel-blue-50/50 border border-steel-blue-100 rounded-xl text-steel-blue-900 placeholder:text-steel-blue-400 text-base focus:outline-none focus:ring-2 focus:ring-steel-blue-500/20 focus:border-steel-blue-400 transition"
                        />
                      </div>
                      <div className="relative">
                        <label htmlFor="company" className="sr-only">Company Name</label>
                        <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-steel-blue-400 z-10" />
                        <input
                          type="text"
                          id="company"
                          name="company"
                          value={form.company}
                          onChange={handleChange}
                          placeholder="Company / Business name"
                          className="w-full pl-11 pr-4 py-3.5 bg-steel-blue-50/50 border border-steel-blue-100 rounded-xl text-steel-blue-900 placeholder:text-steel-blue-400 text-base focus:outline-none focus:ring-2 focus:ring-steel-blue-500/20 focus:border-steel-blue-400 transition"
                        />
                      </div>
                    </div>

                    {/* Service selector */}
                    <div className="relative">
                      <label htmlFor="service" className="sr-only">Select Service</label>
                      <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-steel-blue-400 pointer-events-none z-10" />
                      <select
                        id="service"
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3.5 bg-steel-blue-50/50 border border-steel-blue-100 rounded-xl text-steel-blue-900 text-base appearance-none focus:outline-none focus:ring-2 focus:ring-steel-blue-500/20 focus:border-steel-blue-400 transition cursor-pointer"
                      >
                        <option value="" disabled className="text-steel-blue-400">Which service are you interested in?</option>
                        {SERVICES.map((s) => (
                          <option key={s} value={s} className="text-steel-blue-900 bg-white">{s}</option>
                        ))}
                      </select>
                    </div>

                    {/* Budget selector */}
                    <div className="relative">
                      <label htmlFor="budget" className="sr-only">Budget Range</label>
                      <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-steel-blue-400 pointer-events-none z-10" />
                      <select
                        id="budget"
                        name="budget"
                        value={form.budget}
                        onChange={handleChange}
                        className="w-full px-4 py-3.5 bg-steel-blue-50/50 border border-steel-blue-100 rounded-xl text-steel-blue-900 text-base appearance-none focus:outline-none focus:ring-2 focus:ring-steel-blue-500/20 focus:border-steel-blue-400 transition cursor-pointer"
                      >
                        <option value="" disabled className="text-steel-blue-400">Approximate budget (optional)</option>
                        {BUDGETS.map((b) => (
                          <option key={b} value={b} className="text-steel-blue-900 bg-white">{b}</option>
                        ))}
                      </select>
                    </div>

                    {/* Message */}
                    <div className="relative">
                      <label htmlFor="message" className="sr-only">Your Message</label>
                      <MessageSquare className="absolute left-4 top-4 w-4 h-4 text-steel-blue-400 z-10" />
                      <textarea
                        id="message"
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell us about your project or the problem you're trying to solve..."
                        rows={4}
                        className="w-full pl-11 pr-4 py-3.5 bg-steel-blue-50/50 border border-steel-blue-100 rounded-xl text-steel-blue-900 placeholder:text-steel-blue-400 text-base focus:outline-none focus:ring-2 focus:ring-steel-blue-500/20 focus:border-steel-blue-400 transition resize-none"
                      />
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={formState === "submitting"}
                      className="w-full flex items-center justify-center gap-3 py-4 bg-steel-blue-500 hover:bg-steel-blue-700 disabled:opacity-70 text-white font-bold text-lg rounded-xl transition-all shadow-[0_0_20px_rgba(89,114,141,0.2)] hover:shadow-steel-blue-500/40 hover:-translate-y-0.5 active:translate-y-0"
                    >
                      {formState === "submitting" ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Sending your message...
                        </>
                      ) : (
                        <>
                          Send Message
                          <ArrowRight className="w-5 h-5" />
                        </>
                      )}
                    </button>

                    <p className="text-center text-xs text-steel-blue-400">
                      No spam. No obligations. We respect your privacy.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
