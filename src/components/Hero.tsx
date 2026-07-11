"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import MagneticButton from "./MagneticButton";

export default function Hero() {
  const orb1Ref = useRef<HTMLDivElement>(null);
  const orb2Ref = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = (e.clientY / window.innerHeight) * 2 - 1;
    };

    // RAF loop — updates DOM directly, zero React re-renders
    const animate = () => {
      // Lerp toward target
      currentX += (mouseX - currentX) * 0.08;
      currentY += (mouseY - currentY) * 0.08;

      if (orb1Ref.current) {
        orb1Ref.current.style.transform = `translate(${currentX * 30}px, ${currentY * 20}px)`;
      }
      if (orb2Ref.current) {
        orb2Ref.current.style.transform = `translate(${currentX * -20}px, ${currentY * -15}px)`;
      }
      if (svgRef.current) {
        svgRef.current.style.transform = `translate(${currentX * 10}px, ${currentY * 8}px)`;
      }
      if (titleRef.current) {
        titleRef.current.style.transform = `translateX(${currentX * -8}px)`;
      }
      if (subtitleRef.current) {
        subtitleRef.current.style.transform = `translateX(${currentX * -5}px)`;
      }
      if (descRef.current) {
        descRef.current.style.transform = `translateX(${currentX * -3}px)`;
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden carbon-fiber">
      {/* Background gradient orbs with mouse parallax */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full">
          <div
            ref={orb1Ref}
            className="hero-orb hero-orb-1 absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-gold/10 via-gold/5 to-transparent blur-3xl animate-pulse-gold will-change-transform"
          />
        </div>
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full">
          <div
            ref={orb2Ref}
            className="hero-orb hero-orb-2 absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-gradient-to-tl from-gold/5 via-transparent to-transparent blur-3xl will-change-transform"
          />
        </div>
        {/* Diagonal accent lines with mouse parallax */}
        <svg
          ref={svgRef}
          className="hero-svg-lines absolute inset-0 w-full h-full opacity-[0.03] will-change-transform"
          aria-hidden="true"
        >
          <line x1="0" y1="0" x2="100%" y2="100%" stroke="#c9a84c" strokeWidth="1" />
          <line x1="20%" y1="0" x2="100%" y2="60%" stroke="#c9a84c" strokeWidth="0.5" />
          <line x1="0" y1="40%" x2="60%" y2="100%" stroke="#c9a84c" strokeWidth="0.5" />
        </svg>
      </div>

      {/* Top navigation bar */}
      <nav className="absolute top-0 left-0 right-0 z-50 px-6 lg:px-12 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-gold font-display text-2xl font-bold tracking-widest uppercase"
          >
            Pagani
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="hidden md:flex items-center gap-8 text-sm text-muted-light tracking-wider uppercase"
          >
            {["Heritage", "Craftsmanship", "Models"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="relative group cursor-pointer"
                data-cursor-hover
              >
                <span className="hover:text-gold transition-colors duration-300">
                  {item}
                </span>
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </motion.div>
        </div>
      </nav>

      {/* Main hero content with mouse parallax */}
      <div className="hero-content relative z-10 px-6 lg:px-12 max-w-7xl mx-auto w-full">
        <div className="flex flex-col items-center text-center">
          {/* Subtitle label */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-6"
          >
            <div ref={subtitleRef} className="will-change-transform">
              <span className="inline-block px-4 py-2 text-xs tracking-[0.3em] uppercase text-gold border border-gold/30 rounded-full glass-gold">
                Italian Automotive Art
              </span>
            </div>
          </motion.div>

          {/* Main headline with mouse parallax */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight leading-none mb-6"
          >
            <span ref={titleRef} className="text-gradient-gold will-change-transform">Zonda</span>
            <br />
            <span className="text-foreground/90">The Legend</span>
          </motion.h1>

          {/* Description with mouse parallax */}
          <motion.p
            ref={descRef}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="max-w-2xl text-lg md:text-xl text-muted leading-relaxed mb-12 font-light will-change-transform"
          >
            Where art meets engineering — a handcrafted masterpiece born from
            the vision of Horacio Pagani. Every curve tells a story of
            passion, precision, and uncompromising excellence.
          </motion.p>

          {/* CTA buttons with magnetic effect */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <MagneticButton
              href="#models"
              strength={0.25}
              className="group relative px-8 py-4 bg-gold text-background font-semibold tracking-wider uppercase text-sm overflow-hidden rounded-sm transition-all duration-300 hover:shadow-lg hover:shadow-gold/25 inline-block text-center"
            >
              <span className="relative z-10">Explore Models</span>
              <div className="absolute inset-0 bg-gradient-to-r from-gold-light to-gold-dark opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </MagneticButton>
            <MagneticButton
              href="#heritage"
              strength={0.25}
              className="group px-8 py-4 border border-gold/30 text-gold font-semibold tracking-wider uppercase text-sm rounded-sm transition-all duration-300 hover:bg-gold/10 hover:border-gold/60 inline-block text-center"
            >
              Discover Heritage
            </MagneticButton>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="scroll-indicator absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="text-xs tracking-[0.2em] uppercase text-muted">
          Scroll
        </span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-gold/50 to-transparent">
          <motion.div
            animate={{
              y: [0, 48, 0],
              opacity: [1, 0, 1],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-full h-4 bg-gradient-to-b from-gold to-transparent"
          />
        </div>
      </motion.div>

      {/* Bottom gold line */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
    </section>
  );
}
