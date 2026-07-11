"use client";

import TiltCard from "./TiltCard";

interface ModelCardProps {
  name: string;
  year: string;
  description: string;
  highlights: string[];
}

function ModelCard({ name, year, description, highlights }: ModelCardProps) {
  return (
    <div className="model-card-wrap group relative">
      <TiltCard maxTilt={8} scale={1.02} glareEnabled={true}>
        <div className="relative overflow-hidden rounded-sm glass hover:glass-gold transition-all duration-500 p-8 md:p-10">
          {/* Decorative corner */}
          <div className="absolute top-0 right-0 w-20 h-20">
            <div className="absolute top-0 right-0 w-0 h-0 border-t-[80px] border-r-[80px] border-t-gold/10 border-r-transparent transition-all duration-500 group-hover:border-t-gold/30" />
          </div>

          {/* Model name with gold accent line */}
          <div className="relative mb-6">
            <div className="w-10 h-[2px] bg-gold mb-4 transition-all duration-500 group-hover:w-16" />
            <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground">
              {name}
            </h3>
            <span className="text-xs tracking-[0.2em] uppercase text-gold">
              {year}
            </span>
          </div>

          {/* Description */}
          <p className="text-muted text-sm leading-relaxed mb-6 line-clamp-2">
            {description}
          </p>

          {/* Highlights */}
          <ul className="space-y-2">
            {highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-xs text-muted-light/80"
              >
                <span className="mt-1.5 w-1 h-1 rounded-full bg-gold/60 flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>

          {/* Hover shine effect */}
          <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/[0.02] to-transparent pointer-events-none" />
        </div>
      </TiltCard>
    </div>
  );
}

const models: Omit<ModelCardProps, "index">[] = [
  {
    name: "Zonda C12",
    year: "1999–2002",
    description:
      "The original masterpiece that started it all. Powered by a Mercedes-Benz M120 V12 engine, the C12 introduced the world to Pagani's unparalleled approach to automotive design.",
    highlights: [
      "6.0L V12 Mercedes-AMG engine — 389 hp",
      "Carbon-fiber body over a chrome-moly frame",
      "Only 5 units produced",
      "Top speed: 330 km/h",
    ],
  },
  {
    name: "Zonda F",
    year: "2005–2006",
    description:
      "Named in honor of driver Juan Manuel Fangio, the Zonda F was a massive leap forward. Enhanced aerodynamics, more power, and a lighter chassis pushed boundaries further.",
    highlights: [
      "7.3L V12 AMG engine — 602 hp",
      "Redesigned front splitter and rear diffuser",
      "0–100 km/h in 3.6 seconds",
      "Considered one of the greatest driver's cars",
    ],
  },
  {
    name: "Zonda Cinque",
    year: "2009",
    description:
      "A road-legal track monster with a sequential gearbox and aggressive aerodynamics. Only 5 coupes and 5 roadsters were ever built, making it among the rarest Zondas.",
    highlights: [
      "7.3L V12 — 678 hp, 780 Nm torque",
      "6-speed sequential gearbox",
      "Carbon-titanium monocoque chassis",
      "Active aerodynamics with airbrake",
    ],
  },
  {
    name: "Zonda Revolución",
    year: "2012",
    description:
      "The ultimate track-only Zonda. With 800 hp, a magnesium gearbox, and F1-derived technology, the Revolución represents the absolute pinnacle of Zonda evolution.",
    highlights: [
      "7.3L V12 — 800 hp at 8,500 RPM",
      "Magnesium 6-speed sequential gearbox",
      "Double wishbone push-rod suspension",
      "0–100 km/h in 2.6 seconds",
    ],
  },
];

export default function Models() {
  return (
    <section
      id="models"
      className="relative py-32 px-6 lg:px-12"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-carbon via-background to-carbon" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section header */}
        <div className="models-header text-center mb-16"
        >
          <span className="inline-block px-4 py-2 text-xs tracking-[0.3em] uppercase text-gold border border-gold/30 rounded-full glass-gold mb-6">
            The Legacy
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Iconic <span className="text-gradient-gold">Variants</span>
          </h2>
          <p className="max-w-2xl mx-auto text-muted text-lg font-light leading-relaxed">
            From the original C12 to the track-destroying Revolución, each
            Zonda variant pushed the boundaries of what a hypercar could be.
          </p>
        </div>

        {/* Model cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {models.map((model) => (
            <ModelCard
              key={model.name}
              name={model.name}
              year={model.year}
              description={model.description}
              highlights={model.highlights}
            />
          ))}
        </div>

        {/* Quote */}
        <div className="quote-section mt-20 text-center"
        >
          <div className="max-w-3xl mx-auto px-6 py-10 border-t border-gold/10">
            <p className="font-display text-xl md:text-2xl italic text-muted leading-relaxed">
              &ldquo;A car is not just a machine. It is a work of art, an
              expression of passion, and a testament to the pursuit of
              perfection.&rdquo;
            </p>
            <p className="mt-4 text-sm tracking-wider text-gold uppercase">
              — Horacio Pagani
            </p>
          </div>
        </div>
      </div>

      {/* Bottom divider */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
    </section>
  );
}