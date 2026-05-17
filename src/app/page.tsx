import dynamic from "next/dynamic";
import AboutUs from "@/components/AboutUs";
import FeaturedMarquee from "@/components/FeaturedMarquee";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import FAQ from "@/components/FAQ";
import LeadForm from "@/components/LeadForm";
import Footer from "@/components/Footer";
import FlowArt, { FlowSection } from "@/components/ui/story-scroll";

// ScrollyCanvas uses useScroll({ target: ref }) which requires a hydrated DOM ref.
// Skipping SSR avoids the "ref is defined but not hydrated" framer-motion error.
const ScrollyCanvas = dynamic(() => import("@/components/ScrollyCanvas"), {
  ssr: false,
  loading: () => (
    <div className="relative h-[400vh] w-full bg-[#28384A]">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center">
        <div className="w-12 h-12 border-2 border-steel-blue-500/20 border-t-steel-blue-500 rounded-full animate-spin" />
      </div>
    </div>
  ),
});

const Overlay = dynamic(() => import("@/components/Overlay"), { ssr: false });

export default function Home() {
  return (
    <main
      id="top"
      className="min-h-screen selection:bg-steel-blue-500/30 selection:text-white"
    >
      {/* Scroll-linked video sequence with parallax overlay */}
      <section id="hero" aria-label="Hero">
        <ScrollyCanvas>
          <Overlay />
        </ScrollyCanvas>
      </section>

      {/* About Us & Featured Marquee (Standard static sections) */}
      <div className="bg-[#ffffff] border-t border-steel-blue-100 relative z-10">
        <AboutUs />
        <FeaturedMarquee />
      </div>

      {/* Story-scrolled deck of sections */}
      <FlowArt>
        <FlowSection id="services" aria-label="Our Services" className="bg-steel-blue-50/20">
          <Services />
        </FlowSection>

        <FlowSection id="why-us" aria-label="Why Choose ML Arc" className="bg-[#ffffff] border-t border-steel-blue-100/50">
          <WhyUs />
        </FlowSection>

        <FlowSection id="faq" aria-label="FAQ" className="bg-[#ffffff] border-t border-steel-blue-100/50">
          <FAQ />
        </FlowSection>

        <FlowSection id="contact" aria-label="Contact ML Arc" className="bg-[#ffffff] border-t border-steel-blue-100">
          <LeadForm />
        </FlowSection>
      </FlowArt>

      {/* Footer */}
      <Footer />
    </main>
  );
}
