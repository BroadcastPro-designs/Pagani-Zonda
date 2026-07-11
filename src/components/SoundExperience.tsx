"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";

interface SoundClip {
  id: string;
  title: string;
  description: string;
  icon: string;
  frequency: number; // For visualizer animation
  color: string;
}

const soundClips: SoundClip[] = [
  {
    id: "startup",
    title: "Cold Start",
    description: "The legendary AMG V12 awakens — a deep, guttural roar that reverberates through the soul.",
    icon: "⚡",
    frequency: 2.5,
    color: "#c9a84c",
  },
  {
    id: "idle",
    title: "Idle Rumble",
    description: "A menacing, low-frequency purr — the heartbeat of 7.3 liters of naturally aspirated fury.",
    icon: "🔊",
    frequency: 1.2,
    color: "#e2c96e",
  },
  {
    id: "rev",
    title: "Full Rev",
    description: "760 horsepower unleashed — the V12 screams to 8,500 RPM in a symphony of mechanical perfection.",
    icon: "🏎️",
    frequency: 4.0,
    color: "#a8882e",
  },
  {
    id: "flyby",
    title: "Track Flyby",
    description: "The Doppler effect in its purest form — a Zonda Revolución tearing through the air at 350 km/h.",
    icon: "💨",
    frequency: 3.2,
    color: "#c9a84c",
  },
];

// Waveform visualizer component
function WaveformVisualizer({
  isPlaying,
  frequency,
  color,
}: {
  isPlaying: boolean;
  frequency: number;
  color: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number | null>(null);
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth * 2;
      canvas.height = canvas.offsetHeight * 2;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      if (isPlaying) {
        timeRef.current += 0.03;
      }

      const bars = 64;
      const barWidth = width / bars;
      const centerY = height / 2;

      for (let i = 0; i < bars; i++) {
        const x = i * barWidth;
        const normalizedX = i / bars;

        // Create wave pattern
        const wave1 = Math.sin(normalizedX * Math.PI * frequency + timeRef.current * 3) * 0.5;
        const wave2 = Math.sin(normalizedX * Math.PI * frequency * 1.5 + timeRef.current * 2) * 0.3;
        const wave3 = Math.sin(normalizedX * Math.PI * 2 + timeRef.current * 1.5) * 0.2;
        const amplitude = isPlaying ? (wave1 + wave2 + wave3) : Math.sin(normalizedX * Math.PI) * 0.1;

        const barHeight = Math.abs(amplitude) * height * 0.8;

        // Gold gradient for bars
        const gradient = ctx.createLinearGradient(x, centerY - barHeight / 2, x, centerY + barHeight / 2);
        gradient.addColorStop(0, `${color}88`);
        gradient.addColorStop(0.5, color);
        gradient.addColorStop(1, `${color}88`);

        ctx.fillStyle = gradient;
        ctx.fillRect(
          x + 1,
          centerY - barHeight / 2,
          barWidth - 2,
          barHeight
        );
      }

      animFrameRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPlaying, frequency, color]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full"
      style={{ display: "block" }}
    />
  );
}

// Sound card component
function SoundCard({
  clip,
  isActive,
  onToggle,
}: {
  clip: SoundClip;
  isActive: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`relative group cursor-pointer ${isActive ? "z-10" : ""}`}
      onClick={onToggle}
      data-cursor-hover
    >
      <div
        className={`relative overflow-hidden rounded-sm p-6 transition-all duration-500 ${
          isActive
            ? "glass-gold glow-gold"
            : "glass hover:glass-gold"
        }`}
      >
        {/* Active indicator */}
        {isActive && (
          <motion.div
            layoutId="activeIndicator"
            className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-gold-dark via-gold to-gold-light"
          />
        )}

        {/* Icon */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-2xl">{clip.icon}</span>
          {/* Play/Pause button */}
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-300 ${
              isActive
                ? "border-gold bg-gold/10"
                : "border-white/10 group-hover:border-gold/40"
            }`}
          >
            {isActive ? (
              <svg width="12" height="12" viewBox="0 0 12 12" fill="#c9a84c">
                <rect x="2" y="1" width="3" height="10" rx="0.5" />
                <rect x="7" y="1" width="3" height="10" rx="0.5" />
              </svg>
            ) : (
              <svg width="12" height="12" viewBox="0 0 12 12" fill="#c9a84c">
                <polygon points="2,0 12,6 2,12" />
              </svg>
            )}
          </div>
        </div>

        {/* Title & description */}
        <h3
          className={`font-display text-lg font-bold mb-2 transition-colors duration-300 ${
            isActive ? "text-gold" : "text-foreground"
          }`}
        >
          {clip.title}
        </h3>
        <p className="text-sm text-muted leading-relaxed">{clip.description}</p>

        {/* Mini waveform bars (static, decorative) */}
        <div className="flex items-end gap-[2px] mt-4 h-4">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className={`w-1 rounded-full transition-all duration-300 ${
                isActive ? "bg-gold/60" : "bg-white/10"
              }`}
              style={{
                height: isActive
                  ? `${Math.sin(i * 0.5) * 50 + 50}%`
                  : `${Math.sin(i * 0.3) * 30 + 20}%`,
                animationDelay: `${i * 0.05}s`,
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function SoundExperience() {
  const [activeClip, setActiveClip] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  // Synthesize engine-like sound using Web Audio API
  const startSynthSound = useCallback((clip: SoundClip) => {
    try {
      // Stop any existing sound
      stopSynthSound();

      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      audioContextRef.current = ctx;

      // Create oscillator for engine tone
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(80 + clip.frequency * 10, ctx.currentTime);

      // Add slight detune for richness
      osc.detune.setValueAtTime(5, ctx.currentTime);

      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.1);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      oscillatorRef.current = osc;
      gainRef.current = gain;

      // Modulate frequency to simulate engine revving
      const modulateFrequency = () => {
        if (!oscillatorRef.current || !audioContextRef.current) return;
        const time = audioContextRef.current.currentTime;
        const baseFreq = 80 + clip.frequency * 10;
        oscillatorRef.current.frequency.setValueAtTime(
          baseFreq + Math.sin(time * clip.frequency) * 20,
          time
        );
      };

      const interval = setInterval(modulateFrequency, 50);

      // Store interval for cleanup
      (window as any).__paganiAudioInterval = interval;
    } catch {
      // Web Audio API not available
    }
  }, []);

  const stopSynthSound = useCallback(() => {
    if ((window as any).__paganiAudioInterval) {
      clearInterval((window as any).__paganiAudioInterval);
    }
    if (gainRef.current && audioContextRef.current) {
      gainRef.current.gain.linearRampToValueAtTime(
        0,
        audioContextRef.current.currentTime + 0.1
      );
    }
    setTimeout(() => {
      if (oscillatorRef.current) {
        try { oscillatorRef.current.stop(); } catch {}
        oscillatorRef.current = null;
      }
      if (audioContextRef.current) {
        audioContextRef.current.close();
        audioContextRef.current = null;
      }
    }, 150);
  }, []);

  const toggleClip = useCallback(
    (clipId: string) => {
      if (activeClip === clipId && isPlaying) {
        stopSynthSound();
        setIsPlaying(false);
        setActiveClip(null);
      } else {
        const clip = soundClips.find((c) => c.id === clipId);
        if (clip) {
          startSynthSound(clip);
          setIsPlaying(true);
          setActiveClip(clipId);
        }
      }
    },
    [activeClip, isPlaying, startSynthSound, stopSynthSound]
  );

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopSynthSound();
    };
  }, [stopSynthSound]);

  const activeClipData = soundClips.find((c) => c.id === activeClip);

  return (
    <section
      id="sound"
      className="relative py-32 px-6 lg:px-12 carbon-fiber"
    >
      {/* Background accent */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-gold/[0.03] to-transparent blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section header */}
        <div className="sound-header text-center mb-16">
          <span className="inline-block px-4 py-2 text-xs tracking-[0.3em] uppercase text-gold border border-gold/30 rounded-full glass-gold mb-6">
            Sound Experience
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            The Voice of the{" "}
            <span className="text-gradient-gold">V12</span>
          </h2>
          <p className="max-w-2xl mx-auto text-muted text-lg font-light leading-relaxed">
            Close your eyes and listen — the Mercedes-AMG 7.3L V12 is not just
            an engine. It is an instrument, tuned to perfection, capable of
            making grown adults weep with joy.
          </p>
        </div>

        {/* Waveform visualizer */}
        <div className="max-w-4xl mx-auto mb-16">
          <div
            className={`relative h-32 md:h-40 rounded-sm overflow-hidden transition-all duration-500 ${
              isPlaying ? "glass-gold glow-gold" : "glass"
            }`}
          >
            <WaveformVisualizer
              isPlaying={isPlaying}
              frequency={activeClipData?.frequency ?? 2}
              color={activeClipData?.color ?? "#c9a84c"}
            />

            {/* Center label */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              {!isPlaying && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-xs tracking-[0.3em] uppercase text-muted/40"
                >
                  Select a sound to begin
                </motion.p>
              )}
              {isPlaying && activeClipData && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                  <span className="text-sm tracking-wider text-gold/80 font-medium">
                    {activeClipData.title}
                  </span>
                </motion.div>
              )}
            </div>
          </div>
        </div>

        {/* Sound cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {soundClips.map((clip) => (
            <SoundCard
              key={clip.id}
              clip={clip}
              isActive={activeClip === clip.id}
              onToggle={() => toggleClip(clip.id)}
            />
          ))}
        </div>

        {/* Footer note */}
        <div className="mt-12 text-center">
          <p className="text-xs text-muted/40 tracking-wide">
            🔊 Click a sound card to hear a synthesized representation of the
            AMG V12 engine
          </p>
        </div>
      </div>

      {/* Bottom divider */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
    </section>
  );
}
