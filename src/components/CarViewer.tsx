"use client";

import { useState, useCallback, useEffect, useRef, Component, ReactNode } from "react";
import dynamic from "next/dynamic";
import { useMouseRef } from "@/hooks/useMousePosition";

// Dynamically import Spline to avoid SSR issues (WebGL requires browser)
const Spline = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full">
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
        <span className="text-xs tracking-[0.2em] uppercase text-muted">
          Loading 3D Scene
        </span>
      </div>
    </div>
  ),
});

const SPLINE_SCENE_URL =
  "https://prod.spline.design/CGw4h2E26wcJvjYV/scene.splinecode";

// -------------------------------------------------------------------
// Error boundary for Spline scene failures
// -------------------------------------------------------------------
interface ErrorBoundaryState {
  hasError: boolean;
}

class SplineErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function ErrorFallback() {
  return (
    <div className="flex items-center justify-center h-full">
      <div className="flex flex-col items-center gap-3 text-center">
        <span className="text-4xl">🏎️</span>
        <p className="text-sm text-muted font-light max-w-xs">
          3D viewer unavailable. Please ensure WebGL is enabled in your
          browser.
        </p>
      </div>
    </div>
  );
}

const TWO_PI = Math.PI * 2;

export default function CarViewer() {
  const [isLoaded, setIsLoaded] = useState(false);
  const mouseRef = useMouseRef();
  const splineAppRef = useRef<any>(null);
  const rotationRef = useRef({ x: 0, y: 0 });
  const autoRotationSpeed = useRef(0.003);
  const mouseActiveRef = useRef(false);
  const mouseTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleLoad = useCallback(() => {
    setIsLoaded(true);
  }, []);

  // Auto-rotation + mouse-follow animation loop (no React state updates)
  useEffect(() => {
    if (!isLoaded) return;

    let animFrame: number;

    const animate = () => {
      const app = splineAppRef.current;
      if (app) {
        const allObjects = app.findAllObjects();
        const rootObj = allObjects?.[0];

        if (rootObj) {
          if (mouseActiveRef.current) {
            // Mouse control: smoothly lerp toward mouse-influenced rotation
            const targetY = rotationRef.current.y + mouseRef.current.x * 0.02;
            rotationRef.current.y += (targetY - rotationRef.current.y) * 0.06;
            rotationRef.current.x += (mouseRef.current.y * 0.3 - rotationRef.current.x) * 0.06;
          } else {
            // Auto-rotation: slow continuous spin around Y axis
            rotationRef.current.y += autoRotationSpeed.current;
          }

          // Wrap Y rotation to avoid floating-point accumulation
          rotationRef.current.y = rotationRef.current.y % TWO_PI;

          rootObj.rotation.x = rotationRef.current.x;
          rootObj.rotation.y = rotationRef.current.y;
        }
      }

      animFrame = requestAnimationFrame(animate);
    };

    animFrame = requestAnimationFrame(animate);

    return () => {
      if (animFrame) cancelAnimationFrame(animFrame);
    };
  }, [isLoaded, mouseRef]);

  // Handle mouse state for 3D interaction via event listeners (no polling)
  useEffect(() => {
    if (!isLoaded) return;

    const handleMouseMove = () => {
      mouseActiveRef.current = true;
      if (mouseTimeoutRef.current) clearTimeout(mouseTimeoutRef.current);
      mouseTimeoutRef.current = setTimeout(() => {
        mouseActiveRef.current = false;
      }, 3000);
    };

    const handleMouseLeave = () => {
      mouseActiveRef.current = false;
      if (mouseTimeoutRef.current) clearTimeout(mouseTimeoutRef.current);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      if (mouseTimeoutRef.current) clearTimeout(mouseTimeoutRef.current);
    };
  }, [isLoaded]);

  const onSplineLoad = useCallback(
    (spline: any) => {
      splineAppRef.current = spline;
      handleLoad();
    },
    [handleLoad]
  );

  return (
    <section className="relative h-[85vh] min-h-[500px] w-full overflow-hidden bg-background">
      {/* Ambient gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-carbon/40 to-background z-0" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,168,76,0.02)_0%,transparent_60%)] z-0" />

      {/* Top label */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 z-20 text-center pointer-events-none">
        <span className="inline-block px-4 py-2 text-xs tracking-[0.3em] uppercase text-gold/50 border border-gold/10 rounded-full">
          Pagani Zonda · 3D Experience
        </span>
      </div>

      {/* Interaction hint */}
      <div className="absolute top-16 left-1/2 -translate-x-1/2 z-20 text-center pointer-events-none">
        <p
          className={`text-xs tracking-[0.15em] text-gold/40 transition-opacity duration-500 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        >
          Move your mouse to explore
        </p>
      </div>

      {/* Bottom hint */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 text-center pointer-events-none">
        <p className="text-xs tracking-[0.2em] uppercase text-muted/30">
          Drag · Scroll · Explore
        </p>
      </div>

      {/* Loading overlay - fades out once scene is loaded */}
      <div
        className={`absolute inset-0 z-30 flex items-center justify-center bg-background transition-opacity duration-700 pointer-events-none ${
          isLoaded ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
          <span className="text-xs tracking-[0.2em] uppercase text-muted">
            Loading 3D Experience
          </span>
        </div>
      </div>

      {/* Spline 3D Scene */}
      <div className="absolute inset-0 z-10">
        <SplineErrorBoundary fallback={<ErrorFallback />}>
          <Spline
            scene={SPLINE_SCENE_URL}
            onLoad={onSplineLoad}
            style={{ width: "100%", height: "100%" }}
          />
        </SplineErrorBoundary>
      </div>
    </section>
  );
}
