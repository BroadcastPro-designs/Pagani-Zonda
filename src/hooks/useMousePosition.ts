"use client";

import { useEffect, useRef, useCallback } from "react";

interface MousePosition {
  /** Normalized X: -1 (left) to 1 (right) */
  x: number;
  /** Normalized Y: -1 (top) to 1 (bottom) */
  y: number;
  /** Raw pixel X */
  rawX: number;
  /** Raw pixel Y */
  rawY: number;
  /** Whether mouse is over the viewport */
  isOnScreen: boolean;
}

type MouseCallback = (pos: MousePosition) => void;

/**
 * Performance-optimized mouse position hook that uses refs + RAF
 * instead of React state, avoiding re-renders on mouse move.
 * Components should use the callback to update only what they need.
 */
export function useMousePosition(callback?: MouseCallback): MousePosition {
  const posRef = useRef<MousePosition>({
    x: 0,
    y: 0,
    rawX: 0,
    rawY: 0,
    isOnScreen: false,
  });
  const rafRef = useRef<number | null>(null);
  const pendingRef = useRef(false);

  const flush = useCallback(() => {
    pendingRef.current = false;
    if (callback) callback(posRef.current);
  }, [callback]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      posRef.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
        rawX: e.clientX,
        rawY: e.clientY,
        isOnScreen: true,
      };
      if (!pendingRef.current) {
        pendingRef.current = true;
        rafRef.current = requestAnimationFrame(flush);
      }
    };

    const handleMouseLeave = () => {
      posRef.current = { ...posRef.current, isOnScreen: false };
    };

    const handleMouseEnter = () => {
      posRef.current = { ...posRef.current, isOnScreen: true };
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [flush]);

  return posRef.current;
}

/**
 * Simpler hook for components that just need raw position values
 * via refs (no callbacks, no state updates).
 */
export function useMouseRef() {
  const posRef = useRef<MousePosition>({
    x: 0,
    y: 0,
    rawX: 0,
    rawY: 0,
    isOnScreen: false,
  });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      posRef.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
        rawX: e.clientX,
        rawY: e.clientY,
        isOnScreen: true,
      };
    };

    const handleMouseLeave = () => {
      posRef.current = { ...posRef.current, isOnScreen: false };
    };

    const handleMouseEnter = () => {
      posRef.current = { ...posRef.current, isOnScreen: true };
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, []);

  return posRef;
}
