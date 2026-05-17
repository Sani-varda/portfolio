"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useScroll, useTransform, useMotionValueEvent, motion } from "framer-motion";

const FRAME_COUNT = 121;
const BATCH_SIZE = 10;

const pad = (num: number) => num.toString().padStart(3, "0");
const frameSrc = (i: number) => {
  if (i === 120) {
    return `/sequence/frame_120_delay-0.066s.jpeg`;
  }
  return `/sequence/frame_${pad(i)}_delay-0.066s.png`;
};

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => {
      console.warn(`Frame load failed: ${src}`);
      resolve(img); // resolve anyway to avoid blocking
    };
    img.src = src;
  });
}

export default function ScrollyCanvas({ children }: { children?: React.ReactNode }) {
  // The containerRef MUST always be attached to the same DOM node on every
  // render — never conditionally return a different tree, or framer-motion
  // will throw "ref is defined but not hydrated".
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const imagesRef = useRef<(HTMLImageElement | null)[]>(Array(FRAME_COUNT).fill(null));
  const currentFrameRef = useRef(0);

  const [firstFrameReady, setFirstFrameReady] = useState(false);

  // useScroll always sees the real containerRef — no early returns above this
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);
  const canvasOpacity = useTransform(scrollYProgress, [0.85, 0.98], [1, 0]);
  const containerBg = useTransform(scrollYProgress, [0.85, 0.98], ["#28384A", "#ffffff"]);

  const renderFrame = useCallback((index: number) => {
    const img = imagesRef.current[Math.max(0, Math.min(index, FRAME_COUNT - 1))];
    if (!img?.naturalWidth) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight) {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    const hRatio = canvas.width / img.naturalWidth;
    const vRatio = canvas.height / img.naturalHeight;

    // Determine viewport mode
    const isMobile = canvas.width < 768;

    let ratio = Math.max(hRatio, vRatio);
    let focalX = 0.5;
    let focalY = 0.5;

    if (isMobile) {
      // Zoom out slightly on mobile to capture the suit/shoulders and frame the face perfectly
      ratio = ratio * 0.82;
      focalX = 0.5; // Center Sani horizontally
      focalY = 0.38; // Align towards the top so Sani's head is beautifully framed and not cut off by text
    } else {
      // Zoom out slightly on desktop to keep Sani comfortably in frame (90% of cover size)
      ratio = ratio * 0.90;
      const progress = index / (FRAME_COUNT - 1);

      // Interpolate horizontal position depending on scroll phase to balance layout with text
      if (progress < 0.2) {
        // Section 1 (Title): Keep Sani slightly to the right of center for nice framing
        focalX = 0.53;
      } else if (progress >= 0.2 && progress < 0.5) {
        // Section 2 (Text on Left): Move Sani further right (to 0.65) so he's on the right of the screen
        const t = (progress - 0.2) / 0.3;
        focalX = 0.53 + t * 0.12; // smoothly interpolates to 0.65
      } else if (progress >= 0.5 && progress < 0.8) {
        // Section 3 (Text on Right): Shift Sani to the left (to 0.38) so he moves out of the way of the right text!
        const t = (progress - 0.5) / 0.3;
        focalX = 0.65 - t * 0.27; // smoothly interpolates to 0.38
      } else {
        // Fade out zone: stay at 0.38
        focalX = 0.38;
      }

      focalY = 0.43; // Position head beautifully on desktop
    }

    // Standard high-fidelity focal-point alignment formula
    const cx = canvas.width * focalX - img.naturalWidth * ratio * focalX;
    const cy = canvas.height * focalY - img.naturalHeight * ratio * focalY;

    // Fill background with deep steel blue before drawing to blend nicely if zoomed out
    ctx.fillStyle = "#28384A";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.drawImage(
      img,
      0, 0, img.naturalWidth, img.naturalHeight,
      cx, cy, img.naturalWidth * ratio, img.naturalHeight * ratio
    );
  }, []);

  // Load frame 0 first so the hero appears immediately
  useEffect(() => {
    loadImage(frameSrc(0)).then((img) => {
      imagesRef.current[0] = img;
      setFirstFrameReady(true);
    });
  }, []);

  // Load remaining frames in background batches after frame 0 is shown
  useEffect(() => {
    if (!firstFrameReady) return;
    let cancelled = false;

    (async () => {
      for (let b = 1; b < FRAME_COUNT; b += BATCH_SIZE) {
        if (cancelled) break;
        const end = Math.min(b + BATCH_SIZE, FRAME_COUNT);
        await Promise.all(
          Array.from({ length: end - b }, (_, k) => b + k).map((i) =>
            loadImage(frameSrc(i)).then((img) => {
              imagesRef.current[i] = img;
            })
          )
        );
        // Yield control between batches so scrolling stays smooth
        await new Promise((r) => setTimeout(r, 0));
      }
    })();

    return () => { cancelled = true; };
  }, [firstFrameReady]);

  // Draw frame 0 as soon as it's loaded
  useEffect(() => {
    if (firstFrameReady) renderFrame(0);
  }, [firstFrameReady, renderFrame]);

  // Redraw current frame on window resize
  useEffect(() => {
    const onResize = () => renderFrame(currentFrameRef.current);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [renderFrame]);

  // Drive the canvas with scroll position
  useMotionValueEvent(frameIndex, "change", (latest) => {
    if (!firstFrameReady) return;
    const target = Math.round(latest);
    const images = imagesRef.current;

    // Fall back to nearest loaded frame if target isn't ready yet
    let best = 0;
    for (let delta = 0; delta < FRAME_COUNT; delta++) {
      const lo = target - delta;
      const hi = target + delta;
      if (lo >= 0 && images[lo]?.naturalWidth) { best = lo; break; }
      if (hi < FRAME_COUNT && images[hi]?.naturalWidth) { best = hi; break; }
    }
    currentFrameRef.current = best;
    renderFrame(best);
  });

  return (
    // containerRef is ALWAYS attached to this div — never conditionally omitted
    <motion.div
      ref={containerRef}
      style={{ backgroundColor: containerBg }}
      className="relative h-[400vh] w-full"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <motion.canvas
          ref={canvasRef}
          style={{ opacity: canvasOpacity }}
          className="absolute top-0 left-0 w-full h-full"
        />

        {/* Cinematic radial vignette overlay to enhance text readability */}
        <motion.div
          style={{ opacity: canvasOpacity }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,#28384A_85%)] pointer-events-none opacity-80 z-0"
        />

        {/* Content Children (Text Overlays) */}
        {children}

        {/* Splash overlay — shown only until frame 0 loads (<1 s on local) */}
        {!firstFrameReady && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#28384A] z-50 gap-4">
            <div className="w-12 h-12 border-2 border-steel-blue-500/20 border-t-steel-blue-500 rounded-full animate-spin" />
            <p className="text-white text-sm tracking-widest uppercase">Synchronizing</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
