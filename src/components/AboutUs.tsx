"use client";

import { useState, useEffect } from "react";
import Marquee from "react-fast-marquee";
import ScrollRevealText from "@/components/ScrollRevealText";

export default function AboutUs() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  return (
    <section id="about" className="pt-16 pb-24 md:pt-20 md:pb-36 px-0 bg-transparent relative overflow-hidden flex flex-col gap-12 md:gap-20">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-steel-blue-900 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 opacity-20 pointer-events-none" />

      {/* Moving About Us Marquee */}
      <div className="bg-steel-blue-500 py-8 md:py-10 border-y border-steel-blue-500 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-steel-blue-500 to-transparent z-10"></div>
        <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-steel-blue-500 to-transparent z-10"></div>

        {mounted && (
          <Marquee speed={40} gradient={false} autoFill={true} className="overflow-hidden">
            <div className="flex items-center">
              <h2 className="text-[50px] md:text-[70px] leading-none font-bold tracking-tighter text-white pr-16 select-none">
                About ML Arc<span className="text-[25px] md:text-[40px] align-top text-white/50 ml-4">✦</span>
              </h2>
              <h2 className="text-[50px] md:text-[70px] leading-none font-bold tracking-tighter text-white/30 pr-16 select-none">
                Sani Varada<span className="text-[25px] md:text-[40px] align-top text-white/50 ml-4">✦</span>
              </h2>
            </div>
          </Marquee>
        )}
      </div>

      <div className="max-w-6xl mx-auto relative z-10 px-5 md:px-10 lg:px-16">
        <div className="flex flex-col gap-12 md:gap-16">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-steel-blue-900 leading-[1.1]">
            Led by <span className="text-transparent bg-clip-text bg-gradient-to-r from-steel-blue-500 to-steel-blue-700">Sani Varada</span>, uniting finance, data, & AI automation.
          </h2>

          <div className="flex flex-col gap-10 md:gap-16">
            <ScrollRevealText
              text="ML Arc is an AI-powered digital agency that designs, deploys, and operates intelligent systems for businesses that are serious about growth. We combine deep technical expertise with strategic business thinking — so every system we build moves a number that matters."
              className="text-xl md:text-2xl lg:text-3xl font-medium text-steel-blue-800 leading-relaxed tracking-tight"
            />

            <ScrollRevealText
              text="ML Arc was founded on a simple but radical premise: most businesses don't have a technology problem — they have an execution problem. The tools exist. The data exists. What's missing is the architectural thinking to connect them into something that actually performs. We exist to close that gap."
              className="text-xl md:text-2xl lg:text-3xl font-medium text-[#28384A]/80 leading-relaxed tracking-tight"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
