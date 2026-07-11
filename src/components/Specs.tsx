"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface StatItemProps {
  value: string;
  label: string;
  description: string;
}

function StatItem({ value, label, description }: StatItemProps) {
  return (
    <div className="specs-stat text-center">
      <div
        className="specs-stat-value text-4xl md:text-5xl lg:text-6xl font-display font-bold text-gradient-gold mb-2"
        data-target={value}
      >
        {value}
      </div>
      <div className="text-sm uppercase tracking-[0.2em] text-foreground font-semibold mb-1">
        {label}
      </div>
      <div className="text-sm text-muted-light/60 max-w-[200px] mx-auto">
        {description}
      </div>
    </div>
  );
}

const stats = [
  {
    value: "7.3L",
    label: "V12 Engine",
    description: "Mercedes-AMG V12 naturally aspirated powerplant",
  },
  {
    value: "760",
    label: "Horsepower",
    description: "Peak power at 8,500 RPM for breathtaking acceleration",
  },
  {
    value: "2.6s",
    label: "0–100 km/h",
    description: "Ruthless acceleration that pins you to the seat",
  },
  {
    value: "350+",
    label: "km/h Top Speed",
    description: "Electrifying velocity limited only by aerodynamics",
  },
];

const specsRows = [
  {
    label: "Engine Configuration",
    value: "60° V12, 48-valve",
  },
  {
    label: "Displacement",
    value: "7,291 cc",
  },
  {
    label: "Transmission",
    value: "6-speed sequential / 6-speed manual",
  },
  {
    label: "Drivetrain",
    value: "Rear-wheel drive",
  },
  {
    label: "Weight",
    value: "1,250 kg (dry)",
  },
  {
    label: "Chassis",
    value: "Carbon-titanium monocoque",
  },
  {
    label: "Suspension",
    value: "Independent double wishbone",
  },
  {
    label: "Brakes",
    value: "Carbon-ceramic disc brakes",
  },
];

export default function Specs() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      id="craftsmanship"
      ref={sectionRef}
      className="relative py-32 px-6 lg:px-12 carbon-fiber"
    >
      {/* Background accent */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="specs-bg-orb absolute top-1/3 right-0 w-[400px] h-[400px] rounded-full bg-gradient-to-bl from-gold/[0.03] to-transparent blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section header */}
        <div className="specs-header text-center mb-20"
        >
          <span className="inline-block px-4 py-2 text-xs tracking-[0.3em] uppercase text-gold border border-gold/30 rounded-full glass-gold mb-6">
            Engineering Excellence
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            By the{" "}
            <span className="text-gradient-gold">Numbers</span>
          </h2>
          <p className="max-w-2xl mx-auto text-muted text-lg font-light leading-relaxed">
            Every specification of the Zonda is a testament to Pagani&apos;s
            obsession with perfection. From the handcrafted V12 to the
            carbon-titanium monocoque, no detail is too small.
          </p>
        </div>

        {/* Stats grid */}
        <div className="specs-stats-grid grid grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16 mb-28" id="specs-stats">
          {stats.map((stat, index) => (
            <StatItem
              key={stat.label}
              value={stat.value}
              label={stat.label}
              description={stat.description}
            />
          ))}
        </div>

        {/* Detailed specs table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="specs-table-container max-w-3xl mx-auto"
        >
          <h3 className="font-display text-2xl font-semibold text-center mb-10">
            Detailed <span className="text-gradient-gold">Specifications</span>
          </h3>
          <div className="space-y-1">
            {specsRows.map((row, index) => (
              <div
                key={row.label}
                className="specs-row group flex items-center justify-between px-6 py-4 rounded-sm transition-all duration-300 hover:bg-white/[0.02]"
              >
                <span className="text-muted text-sm tracking-wide uppercase">
                  {row.label}
                </span>
                <span className="text-foreground/90 text-sm font-medium">
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom divider */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
    </section>
  );
}
