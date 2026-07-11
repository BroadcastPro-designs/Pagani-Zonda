"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register plugin once
gsap.registerPlugin(ScrollTrigger);

export default function GSAPScroller() {
  useGSAP(() => {
    // Respect reduced motion
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    // ============================================================
    // 1. HERO — Parallax gradient orbs & SVG lines
    // ============================================================
    const heroSection = document.querySelector("section");
    if (heroSection) {
      // Orbs float at different speeds on scroll
      gsap.utils.toArray<HTMLElement>(".hero-orb").forEach((orb, i) => {
        const speed = i === 0 ? 0.2 : 0.12;
        gsap.to(orb, {
          y: () => window.innerHeight * speed,
          ease: "none",
          scrollTrigger: {
            trigger: heroSection,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      });

      // SVG accent lines parallax
      gsap.to(".hero-svg-lines", {
        y: 100,
        opacity: 0.4,
        ease: "none",
        scrollTrigger: {
          trigger: heroSection,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      // Hero content subtle parallax (moves slower)
      gsap.to(".hero-content", {
        y: -60,
        ease: "none",
        scrollTrigger: {
          trigger: heroSection,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      // Scroll indicator fades out
      gsap.to(".scroll-indicator", {
        opacity: 0,
        y: -20,
        ease: "power2.out",
        scrollTrigger: {
          trigger: heroSection,
          start: "top -20%",
          end: "top -60%",
          scrub: 1,
        },
      });
    }

    // ============================================================
    // 2. HERITAGE — Timeline scrub reveals
    // ============================================================
    const heritageSection = document.getElementById("heritage");
    if (heritageSection) {
      // Section title parallax
      gsap.fromTo(
        ".heritage-title",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: heritageSection,
            start: "top 75%",
            end: "top 35%",
            scrub: 1.5,
          },
        }
      );

      // Each timeline entry: blur-to-clear + slide with scrub
      gsap.utils.toArray<HTMLElement>(".timeline-item").forEach((item) => {
        const isEven =
          (item.getAttribute("data-index") &&
            parseInt(item.getAttribute("data-index")!) % 2 === 0) ??
          true;
        gsap.fromTo(
          item,
          {
            opacity: 0,
            x: isEven ? -60 : 60,
            filter: "blur(6px)",
          },
          {
            opacity: 1,
            x: 0,
            filter: "blur(0px)",
            ease: "power2.out",
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
              end: "top 45%",
              scrub: 1.5,
            },
          }
        );
      });

      // Timeline nodes: scale up + glow pulse
      gsap.utils.toArray<HTMLElement>(".timeline-node").forEach((node) => {
        gsap.fromTo(
          node,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            ease: "back.out(3)",
            scrollTrigger: {
              trigger: node,
              start: "top 80%",
              end: "top 50%",
              scrub: 1.2,
            },
          }
        );
      });

      // Final statement parallax
      gsap.fromTo(
        ".heritage-final",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".heritage-final",
            start: "top 85%",
            end: "top 60%",
            scrub: 1.5,
          },
        }
      );
    }

    // ============================================================
    // 3. SPECS — Counter animation + parallax
    // ============================================================
    const specsSection = document.getElementById("craftsmanship");
    if (specsSection) {
      // Parallax background gradient orb
      gsap.to(".specs-bg-orb", {
        y: -120,
        scale: 1.3,
        ease: "none",
        scrollTrigger: {
          trigger: specsSection,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      // Count-up animation for each stat
      gsap.utils.toArray<HTMLElement>(".specs-stat").forEach((stat) => {
        const valueEl = stat.querySelector<HTMLElement>(".specs-stat-value");
        if (!valueEl) return;

        const rawValue =
          valueEl.getAttribute("data-target") ||
          valueEl.textContent?.trim() ||
          "0";
        const match = rawValue.match(/^([\d.]+)(.*)$/);
        if (!match) return;

        const targetNum = parseFloat(match[1]);
        const suffix = match[2] || "";
        const isDecimal = targetNum % 1 !== 0;
        const proxy = { val: 0 };

        gsap.to(proxy, {
          val: targetNum,
          ease: "power3.out",
          duration: 2.5,
          scrollTrigger: {
            trigger: stat,
            start: "top 85%",
            end: "top 50%",
            scrub: 1.5,
            toggleActions: "play none none reverse",
          },
          onUpdate: () => {
            const display = isDecimal
              ? proxy.val.toFixed(1)
              : Math.round(proxy.val).toString();
            valueEl.textContent = display + suffix;
          },
        });
      });

      // Specs header reveal
      gsap.fromTo(
        ".specs-header",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: specsSection,
            start: "top 75%",
            end: "top 40%",
            scrub: 1.5,
          },
        }
      );

      // Specs table rows staggered parallax
      gsap.utils.toArray<HTMLElement>(".specs-row").forEach((row, i) => {
        gsap.fromTo(
          row,
          { opacity: 0, x: -40 },
          {
            opacity: 1,
            x: 0,
            ease: "power2.out",
            scrollTrigger: {
              trigger: row.closest(".specs-table-container"),
              start: "top 75%",
              end: "+=250",
              scrub: 1,
            },
            delay: i * 0.06,
          }
        );
      });
    }

    // ============================================================
    // 4. MODELS — Card parallax & stagger
    // ============================================================
    const modelsSection = document.getElementById("models");
    if (modelsSection) {
      // Section title reveal
      gsap.fromTo(
        ".models-header",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: modelsSection,
            start: "top 75%",
            end: "top 40%",
            scrub: 1.5,
          },
        }
      );

      // Each card: parallax tilt feel on scroll
      gsap.utils.toArray<HTMLElement>(".model-card-wrap").forEach((card) => {
        gsap.fromTo(
          card,
          { y: 50, opacity: 0, rotateX: 5 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              end: "top 50%",
              scrub: 1.5,
            },
          }
        );
      });

      // Quote section parallax
      gsap.to(".quote-section", {
        y: -20,
        ease: "none",
        scrollTrigger: {
          trigger: ".quote-section",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }

    // ============================================================
    // 5. GALLERY — Section header parallax
    // ============================================================
    const gallerySection = document.getElementById("gallery");
    if (gallerySection) {
      gsap.fromTo(
        ".gallery-header",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: gallerySection,
            start: "top 75%",
            end: "top 40%",
            scrub: 1.5,
          },
        }
      );
    }

    // ============================================================
    // 6. SOUND EXPERIENCE — Section header parallax
    // ============================================================
    const soundSection = document.getElementById("sound");
    if (soundSection) {
      gsap.fromTo(
        ".sound-header",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: soundSection,
            start: "top 75%",
            end: "top 40%",
            scrub: 1.5,
          },
        }
      );
    }

    // ============================================================
    // 7. FOOTER — Subtle parallax
    // ============================================================
    gsap.to("footer", {
      y: -10,
      ease: "none",
      scrollTrigger: {
        trigger: "footer",
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });

    // Refresh ScrollTrigger after setup
    ScrollTrigger.refresh();

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return null;
}
