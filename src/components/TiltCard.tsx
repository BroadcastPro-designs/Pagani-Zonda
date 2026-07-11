"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  scale?: number;
  glareEnabled?: boolean;
}

export default function TiltCard({
  children,
  className = "",
  maxTilt = 10,
  scale = 1.02,
  glareEnabled = true,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [glarePosition, setGlarePosition] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const percentX = ((e.clientX - centerX) / (rect.width / 2)) * 100;
    const percentY = ((e.clientY - centerY) / (rect.height / 2)) * 100;

    setRotate({
      x: -(percentY / 100) * maxTilt,
      y: (percentX / 100) * maxTilt,
    });
    setGlarePosition({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
    setIsHovered(false);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  return (
    /* Perspective must be on a PARENT of the tilted element */
    <div style={{ perspective: 1000 }}>
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={handleMouseEnter}
        animate={{
          rotateX: rotate.x,
          rotateY: rotate.y,
          scale: isHovered ? scale : 1,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        style={{ transformStyle: "preserve-3d" }}
        className={`tilt-card relative ${className}`}
      >
        {children}

        {/* Glare overlay */}
        {glareEnabled && (
          <div
            className="absolute inset-0 rounded-sm pointer-events-none overflow-hidden transition-opacity duration-300"
            style={{ opacity: isHovered ? 1 : 0 }}
          >
            <div
              className="absolute inset-0"
              style={{
                background: `radial-gradient(circle at ${glarePosition.x * 100}% ${glarePosition.y * 100}%, rgba(201, 168, 76, 0.12) 0%, transparent 60%)`,
              }}
            />
          </div>
        )}
      </motion.div>
    </div>
  );
}
