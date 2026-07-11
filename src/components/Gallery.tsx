"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
  span: "tall" | "wide" | "normal";
}

const galleryImages: GalleryImage[] = [
  {
    id: "1",
    src: "https://images.unsplash.com/photo-1621532491295-802521c8340d?auto=format&fit=crop&w=800&q=80",
    alt: "Pagani Zonda side profile",
    caption: "Zonda C12 — Where it all began",
    span: "tall",
  },
  {
    id: "2",
    src: "https://images.unsplash.com/photo-1621532353326-5b48e3e44040?auto=format&fit=crop&w=800&q=80",
    alt: "Pagani Zonda rear view",
    caption: "The iconic rear diffuser and quad exhaust",
    span: "normal",
  },
  {
    id: "3",
    src: "https://images.unsplash.com/photo-1621532551460-63953e34b971?auto=format&fit=crop&w=800&q=80",
    alt: "Pagani Zonda on track",
    caption: "Born to dominate the circuit",
    span: "wide",
  },
  {
    id: "4",
    src: "https://images.unsplash.com/photo-1564419320403-21229d4f97b0?auto=format&fit=crop&w=800&q=80",
    alt: "Pagani carbon fiber detail",
    caption: "Carbon-titanium monocoque craftsmanship",
    span: "normal",
  },
  {
    id: "5",
    src: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=800&q=80",
    alt: "Supercar front view",
    caption: "Every curve sculpted with purpose",
    span: "tall",
  },
  {
    id: "6",
    src: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=800&q=80",
    alt: "Supercar detail shot",
    caption: "Engineering excellence in every detail",
    span: "wide",
  },
];

// Lightbox component
function Lightbox({
  image,
  onClose,
  onPrev,
  onNext,
}: {
  image: GalleryImage;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose, onPrev, onNext]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-[110] w-10 h-10 flex items-center justify-center rounded-full border border-white/20 text-white/60 hover:text-gold hover:border-gold/40 transition-colors"
        data-cursor-hover
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <line x1="2" y1="2" x2="14" y2="14" />
          <line x1="14" y1="2" x2="2" y2="14" />
        </svg>
      </button>

      {/* Nav arrows */}
      <button
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        className="absolute left-4 md:left-8 z-[110] w-10 h-10 flex items-center justify-center rounded-full border border-white/20 text-white/60 hover:text-gold hover:border-gold/40 transition-colors"
        data-cursor-hover
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <polyline points="10,2 4,8 10,14" />
        </svg>
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className="absolute right-4 md:right-8 z-[110] w-10 h-10 flex items-center justify-center rounded-full border border-white/20 text-white/60 hover:text-gold hover:border-gold/40 transition-colors"
        data-cursor-hover
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <polyline points="6,2 12,8 6,14" />
        </svg>
      </button>

      {/* Image */}
      <motion.div
        key={image.id}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="relative max-w-5xl max-h-[85vh] mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={image.src}
          alt={image.alt}
          className="max-w-full max-h-[80vh] object-contain rounded-sm"
        />
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent rounded-b-sm">
          <p className="text-sm text-white/80 font-light">{image.caption}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

// Single gallery card
function GalleryCard({
  image,
  index,
  onClick,
}: {
  image: GalleryImage;
  index: number;
  onClick: () => void;
}) {
  const spanClasses = {
    tall: "row-span-2",
    wide: "col-span-2",
    normal: "",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`group relative overflow-hidden rounded-sm cursor-pointer ${spanClasses[image.span]}`}
      onClick={onClick}
      data-cursor-hover
    >
      {/* Image */}
      <div className="relative w-full h-full min-h-[250px] overflow-hidden">
        <img
          src={image.src}
          alt={image.alt}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />

        {/* Dark overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Gold border accent on hover */}
        <div className="absolute inset-0 border-2 border-gold/0 group-hover:border-gold/30 transition-all duration-500 rounded-sm" />

        {/* Caption */}
        <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
          <p className="text-xs tracking-[0.15em] uppercase text-gold/80 mb-1">
            {image.caption}
          </p>
        </div>

        {/* Corner accent */}
        <div className="absolute top-3 right-3 w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <svg viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.5" className="w-full h-full">
            <line x1="12" y1="5" x2="19" y2="5" />
            <line x1="19" y1="5" x2="19" y2="12" />
          </svg>
        </div>
      </div>
    </motion.div>
  );
}

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const nextImage = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? 0 : (prev + 1) % galleryImages.length
    );
  }, []);

  const prevImage = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? 0
        : (prev - 1 + galleryImages.length) % galleryImages.length
    );
  }, []);

  return (
    <section id="gallery" className="relative py-32 px-6 lg:px-12">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-carbon to-background" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section header */}
        <div className="gallery-header text-center mb-16">
          <span className="inline-block px-4 py-2 text-xs tracking-[0.3em] uppercase text-gold border border-gold/30 rounded-full glass-gold mb-6">
            Visual Gallery
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Beauty in <span className="text-gradient-gold">Every Angle</span>
          </h2>
          <p className="max-w-2xl mx-auto text-muted text-lg font-light leading-relaxed">
            A curated collection of the Pagani Zonda — capturing the artistry,
            engineering, and raw emotion of the world&apos;s most beautiful hypercar.
          </p>
        </div>

        {/* Masonry grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[250px]">
          {galleryImages.map((image, index) => (
            <GalleryCard
              key={image.id}
              image={image}
              index={index}
              onClick={() => openLightbox(index)}
            />
          ))}
        </div>

        {/* Photo count */}
        <div className="mt-10 text-center">
          <span className="text-xs tracking-[0.2em] uppercase text-muted/50">
            {galleryImages.length} Photos · Click to Enlarge
          </span>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            image={galleryImages[lightboxIndex]}
            onClose={closeLightbox}
            onPrev={prevImage}
            onNext={nextImage}
          />
        )}
      </AnimatePresence>

      {/* Bottom divider */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
    </section>
  );
}
