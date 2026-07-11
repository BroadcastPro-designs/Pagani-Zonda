"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative py-20 px-6 lg:px-12 carbon-fiber">
      {/* Top gold line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-gold font-display text-2xl font-bold tracking-widest uppercase mb-4">
              Pagani
            </div>
            <p className="text-muted text-sm leading-relaxed max-w-xs">
              Handcrafted masterpieces from Modena, Italy. Where art and
              engineering converge to create automotive legends.
            </p>
          </motion.div>

          {/* Quick links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col"
          >
            <h4 className="text-xs uppercase tracking-[0.3em] text-gold mb-6">
              Navigate
            </h4>
            <nav className="flex flex-col gap-3">
              {[
                { label: "Heritage", href: "#heritage" },
                { label: "Craftsmanship", href: "#craftsmanship" },
                { label: "Models", href: "#models" },
                { label: "Gallery", href: "#gallery" },
                { label: "Sound", href: "#sound" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-muted hover:text-gold transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>

          {/* Legacy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-xs uppercase tracking-[0.3em] text-gold mb-6">
              The Legacy
            </h4>
            <p className="text-muted text-sm leading-relaxed">
              Since 1999, Pagani Automobili has redefined the hypercar
              landscape. Every Zonda is a limited-edition work of art,
              meticulously hand-assembled in San Cesario sul Panaro, Italy.
            </p>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="pt-8 border-t border-white/[0.05] flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="text-xs text-muted/60">
            &copy; {new Date().getFullYear()} Pagani Automobili S.p.A. All
            rights reserved. This is a fan-made tribute.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-muted/40 tracking-wide">
              Crafted with passion in Modena
            </span>
            <span className="w-2 h-2 rounded-full bg-gold/40 animate-pulse-gold" />
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
