"use client";

import { useState, useEffect } from "react";
import Marquee from "react-fast-marquee";

export default function FeaturedMarquee() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="bg-steel-blue-500 text-white py-12 md:py-16 border-y border-steel-blue-600 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-steel-blue-500 to-transparent z-10"></div>
      <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-steel-blue-500 to-transparent z-10"></div>

      <div className="flex flex-col gap-6">
        {/* Top small text line */}
        <div className="flex justify-between px-8 md:px-16 text-white text-[10px] md:text-xs font-mono tracking-widest uppercase mb-4 opacity-70">
          <span>Software Agency</span>
          <span>2026</span>
          <span>ML Arc AI</span>
        </div>

        {/* Main Scrolling Marquee */}
        {mounted && (
          <Marquee
            speed={50}
            gradient={false}
            autoFill={true}
            className="overflow-hidden"
          >
            <div className="flex items-center">
              <h2 className="text-[60px] md:text-[80px] leading-none font-bold tracking-tighter text-white pr-16 select-none">
                Software Agency<span className="text-[30px] sm:text-[40px] md:text-[60px] align-top">©</span>
              </h2>
            </div>
          </Marquee>
        )}
      </div>
    </section>
  );
}
