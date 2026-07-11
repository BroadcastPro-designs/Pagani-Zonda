"use client";

interface TimelineItemProps {
  year: string;
  title: string;
  description: string;
  index: number;
}

function TimelineItem({ year, title, description, index }: TimelineItemProps) {
  return (
    <div
      data-index={index}
      className="timeline-item relative pl-10 md:pl-0 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-8 items-start"
    >
      {/* Content */}
      <div className={`${index % 2 === 0 ? "md:text-right md:col-start-1" : "md:col-start-3 md:col-end-4"}`}>
        <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-gold font-semibold">
          {year}
        </span>
        <h3 className="font-display text-xl md:text-2xl font-bold text-foreground mt-1 mb-2">
          {title}
        </h3>
        <p className="text-muted text-sm leading-relaxed">
          {description}
        </p>
      </div>

      {/* Timeline node */}
      <div className="hidden md:flex md:col-start-2 flex-col items-center">
        <div className="timeline-node w-3 h-3 rounded-full bg-gold shadow-[0_0_10px_rgba(201,168,76,0.3)]" />
        <div className="w-[1px] h-full bg-gradient-to-b from-gold/30 to-transparent" />
      </div>

      {/* Mobile timeline line */}
      <div className="absolute left-0 top-0 bottom-0 md:hidden">
        <div className="w-[1px] h-full bg-gradient-to-b from-gold/30 via-gold/20 to-transparent" />
      </div>
      <div className="absolute left-[-4px] top-1 md:hidden">
        <div className="w-[9px] h-[9px] rounded-full bg-gold shadow-[0_0_8px_rgba(201,168,76,0.3)]" />
      </div>
    </div>
  );
}

const timeline: Omit<TimelineItemProps, "index">[] = [
  {
    year: "1988",
    title: "The Vision Begins",
    description:
      "Horacio Pagani, a visionary Argentine-Italian engineer who worked at Lamborghini, begins developing his dream of creating the world's most beautiful supercar using advanced composite materials.",
  },
  {
    year: "1999",
    title: "Zonda C12 Debuts",
    description:
      "At the Geneva Motor Show, the Pagani Zonda C12 is unveiled to the world. Its Mercedes-Benz V12 engine, carbon-fiber chassis, and stunning design immediately captivate the automotive world.",
  },
  {
    year: "2002",
    title: "Zonda S & Roadster",
    description:
      "Pagani releases the Zonda S with a more powerful 7.3L V12, followed by the open-top Roadster edition, proving that beauty and performance can be stripped of a roof without compromise.",
  },
  {
    year: "2005",
    title: "Zonda F — Track Focus",
    description:
      "The Zonda F (named after Juan Manuel Fangio) arrives with a more aggressive aerodynamic package, carbon-fiber bodywork, and a 602 hp V12. It becomes an instant icon.",
  },
  {
    year: "2009",
    title: "Zonda Cinque",
    description:
      "Only five coupes ever built. The Cinque introduced a sequential gearbox, active aerodynamics, and carbon-titanium construction — blurring the line between road car and race car.",
  },
  {
    year: "2012",
    title: "Zonda Revolución",
    description:
      "The absolute zenith of Zonda engineering. A track-only 800 hp monster with magnesium gearbox, F1-derived push-rod suspension, and every possible lightweight component known to motorsport.",
  },
];

export default function Heritage() {
  return (
    <section
      id="heritage"
      className="relative py-32 px-6 lg:px-12"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-carbon to-background" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section header */}
        <div className="heritage-title text-center mb-20"
        >
          <span className="inline-block px-4 py-2 text-xs tracking-[0.3em] uppercase text-gold border border-gold/30 rounded-full glass-gold mb-6">
            The Story
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            A Legacy of{" "}
            <span className="text-gradient-gold">Excellence</span>
          </h2>
          <p className="max-w-2xl mx-auto text-muted text-lg font-light leading-relaxed">
            From a visionary&apos;s dream to an automotive icon — trace the
            journey of the Pagani Zonda through the decades.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative space-y-16 md:space-y-20">
          {timeline.map((item, index) => (
            <TimelineItem
              key={item.year}
              year={item.year}
              title={item.title}
              description={item.description}
              index={index}
            />
          ))}
        </div>

        {/* Final statement */}
        <div className="heritage-final mt-24 text-center"
        >
          <div className="inline-flex items-center gap-4 px-8 py-4 glass-gold rounded-sm">
            <div className="w-2 h-2 rounded-full bg-gold animate-pulse-gold" />
            <span className="text-sm text-gold tracking-wider uppercase">
              Forever a legend. Unmatched. Unforgotten.
            </span>
          </div>
        </div>
      </div>

      {/* Bottom divider */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
    </section>
  );
}
