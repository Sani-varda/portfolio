"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function Overlay() {
  const { scrollYProgress } = useScroll();

  // Section 1: 0% to 20%
  const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.15], [1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.2], [0, -150]);

  // Section 2: 25% to 50%
  const opacity2 = useTransform(scrollYProgress, [0.2, 0.3, 0.4, 0.5], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.2, 0.5], [100, -100]);

  // Section 3: 55% to 80%
  const opacity3 = useTransform(scrollYProgress, [0.5, 0.6, 0.7, 0.8], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.5, 0.8], [100, -100]);

  /* Shared style for the transparent-text headings */
  const headingClip =
    "font-bold tracking-tighter leading-none bg-clip-text text-transparent bg-gradient-to-b from-white via-white/80 to-steel-blue-400";

  return (
    <div className="absolute inset-0 pointer-events-none z-10 w-full h-full flex flex-col justify-center items-center">
      {/* Section 1 */}
      <motion.div
        style={{ opacity: opacity1, y: y1 }}
        className="absolute inset-0 flex items-center justify-center text-center px-6 md:px-12"
      >
        <div className="max-w-5xl">
          <h1
            className={`text-4xl sm:text-6xl md:text-8xl lg:text-9xl mb-6 break-words ${headingClip}`}
          >
            Creative Developer &amp; AI Engineer.
          </h1>
          <p className="text-lg sm:text-2xl md:text-3xl text-white/50 font-medium mt-4">
            Building AI Systems for Business Growth at ML Arc.
          </p>
        </div>
      </motion.div>

      {/* Section 2 */}
      <motion.div
        style={{ opacity: opacity2, y: y2 }}
        className="absolute inset-0 flex items-center justify-start text-left px-6 md:pl-20 lg:pl-40"
      >
        <div className="max-w-3xl">
          <h2
            className={`text-3xl sm:text-5xl md:text-7xl lg:text-8xl mb-6 break-words ${headingClip}`}
          >
            Automating your growth.
          </h2>
          <p className="text-lg sm:text-2xl md:text-3xl text-white/50">
            Websites • AI Agents • CRM • Automation
          </p>
        </div>
      </motion.div>

      {/* Section 3 */}
      <motion.div
        style={{ opacity: opacity3, y: y3 }}
        className="absolute inset-0 flex items-center justify-end text-right px-6 md:pr-20 lg:pr-40"
      >
        <div className="max-w-3xl">
          <h2
            className={`text-4xl sm:text-5xl md:text-7xl lg:text-8xl mb-6 break-words ${headingClip}`}
          >
            Launch in 14 days.
          </h2>
          <p className="text-lg sm:text-2xl md:text-3xl text-white/50">
            Complete done-for-you systems, start to finish.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
