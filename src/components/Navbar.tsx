"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [pastHero, setPastHero] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  /* ── Hide navbar while inside hero, show once past it ──── */
  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById("hero");
      if (hero) {
        const heroBottom = hero.offsetTop + hero.offsetHeight;
        setPastHero(window.scrollY + 100 > heroBottom);
      } else {
        setPastHero(window.scrollY > 60);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // initial check
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── Active section tracking (IntersectionObserver) ─────── */
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.replace("#", ""));
    const observers: IntersectionObserver[] = [];

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  /* ── Smooth scroll helper ───────────────────────────────── */
  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* Skip to main content — accessibility */}
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-steel-blue-500 focus:text-white focus:rounded-lg focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <header
        role="banner"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          pastHero
            ? "bg-white/95 backdrop-blur-md border-b border-steel-blue-100 shadow-md"
            : "bg-transparent"
        }`}
      >
        <nav
          role="navigation"
          aria-label="Main navigation"
          className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between"
        >
          {/* Logo / Home link */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-2 min-h-0"
            aria-label="ML Arc — go to top"
          >
            <span className={`text-xl font-bold tracking-tight transition-colors duration-300 ${pastHero ? "text-[#28384A]" : "text-white"}`}>
              ML Arc
            </span>
          </a>

          {/* Desktop nav links */}
          <ol
            role="list"
            aria-label="Site sections"
            className="hidden md:flex items-center gap-1"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all min-h-0 ${
                      pastHero
                        ? isActive
                          ? "text-[#28384A] bg-steel-blue-100/50"
                          : "text-steel-blue-600 hover:text-[#28384A] hover:bg-steel-blue-50/50"
                        : isActive
                          ? "text-white bg-steel-blue-400/40"
                          : "text-white/60 hover:text-white hover:bg-white/10"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {link.label}
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); handleNavClick("#contact"); }}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-sm font-bold bg-steel-blue-500 text-white hover:bg-steel-blue-600 shadow-lg shadow-black/20 transition-all min-h-0"
            >
              Get Started <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors min-h-0 ${
              pastHero
                ? "text-steel-blue-700 hover:bg-steel-blue-50"
                : "text-white/70 hover:bg-white/10"
            }`}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className={`md:hidden border-t overflow-hidden shadow-xl ${
                pastHero
                  ? "bg-white border-steel-blue-100"
                  : "bg-[#28384A] border-white/10"
              }`}
            >
              <nav aria-label="Mobile navigation" className="px-4 py-4 flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-colors min-h-0 ${
                      pastHero
                        ? "text-steel-blue-700 hover:text-[#28384A] hover:bg-steel-blue-50"
                        : "text-white/70 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
                <a
                  href="#contact"
                  onClick={(e) => { e.preventDefault(); handleNavClick("#contact"); }}
                  className="mt-2 flex items-center justify-center gap-2 px-4 py-3 bg-steel-blue-500 text-white font-bold rounded-xl hover:bg-steel-blue-700 transition-colors"
                >
                  Get Started <ArrowRight className="w-4 h-4" />
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
