"use client";

import { useState, useEffect } from "react";
import { ArrowUpRight } from "lucide-react";

/* ── Social Icon SVGs ───────────────────────────────────────── */
const LinkedInIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

const XIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
  </svg>
);

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.504-5.714-1.464L0 24zm6.59-4.846c1.6.95 3.16 1.448 4.787 1.449 5.483 0 9.944-4.461 9.947-9.948.002-2.659-1.03-5.158-2.905-7.036-1.876-1.879-4.379-2.913-7.039-2.914-5.489 0-9.954 4.465-9.957 9.951-.001 1.785.474 3.526 1.376 5.052L1.246 22.1l6.401-1.679-.001-.001zm11.547-7.794c-.32-.16-1.89-.881-2.185-.989-.295-.108-.51-.162-.724.162-.215.324-.83.989-1.018 1.205-.188.216-.376.243-.696.082-.32-.16-1.348-.497-2.569-1.583-.951-.848-1.593-1.895-1.78-2.22-.188-.323-.02-.498.14-.657.144-.143.32-.376.48-.563.16-.188.213-.322.32-.538.107-.215.053-.403-.026-.563-.08-.16-.724-1.748-.993-2.399-.261-.632-.527-.547-.723-.556-.188-.008-.403-.01-.617-.01-.215 0-.564.081-.86.403-.296.324-1.13 1.103-1.13 2.69 0 1.587 1.157 3.12 1.318 3.336.162.215 2.278 3.479 5.519 4.88.77.334 1.373.533 1.84.681.774.246 1.48.212 2.037.129.621-.093 1.89-.773 2.158-1.48.269-.707.269-1.316.188-1.442-.08-.126-.296-.207-.616-.367z" />
  </svg>
);

const SOCIALS = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/sani-varada-845869176/", icon: LinkedInIcon },
  { name: "Instagram", href: "https://www.instagram.com/mlarc.ai/", icon: InstagramIcon },
  { name: "X", href: "https://x.com/mlarc_ai", icon: XIcon },
  { name: "Facebook", href: "https://www.facebook.com/MLArc", icon: FacebookIcon },
  { name: "WhatsApp", href: "https://wa.me/917021628334", icon: WhatsAppIcon },
];

export default function Footer() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-steel-blue-900 py-8 px-4 md:px-8 border-t border-steel-blue-800">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left — brand + copyright */}
        <div className="flex items-center gap-3">
          <span className="text-white font-bold tracking-tight">ML Arc</span>
          <span className="text-white/20">·</span>
          <span className="text-steel-blue-300 text-xs uppercase tracking-widest font-semibold">© {currentYear}</span>
        </div>

        {/* Center — email */}
        <a
          href="mailto:imsunnystark@gmail.com"
          className="text-steel-blue-300 hover:text-white text-sm font-medium transition-colors flex items-center gap-1 group"
        >
          imsunnystark@gmail.com
          <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-white/80" />
        </a>

        {/* Right — socials */}
        <div className="flex items-center gap-5">
          {SOCIALS.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.name}
              className="text-steel-blue-300 hover:text-white transition-all duration-300 hover:scale-110 flex items-center justify-center"
            >
              <s.icon className="w-5 h-5" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
