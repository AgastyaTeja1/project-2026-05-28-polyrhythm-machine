"use client";

import { useRef, useEffect, useCallback } from "react";
import type { Track, Ripple, FloatingNote, BeatTriggerEvent } from "@/types";
import { playNote, getAudioContext, resumeAudio } from "@/lib/audio";
import { colorWithAlpha, generateId } from "@/lib/utils";

const TWO_PI = Math.PI * 2;
const PERIOD_BEATS = 1; // one full cycle = 1 measure

interface AnimationOptions {
  tracks: Track[];
  bpm: number;
  isPlaying: boolean;
  onBeatTrigger: (event: BeatTriggerEvent) => void;
  onActiveNotesChange: (notes: Set<number>) => void;
}

export function useAnimation(
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  options: AnimationOptions
) {
  const animRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const pausedProgressRef = useRef<number>(0);
  const ripplesRef = useRef<Ripple[]>([]);
  const floatingNotesRef = useRef<FloatingNote[]>([]);
  const prevBeatRef = useRef<Map<string, number>>(new Map());
  const optionsRef = useRef(options);
  optionsRef.current = options;

  const draw = useCallback((timestamp: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { tracks, bpm, isPlaying, onBeatTrigger, onActiveNotesChange } = optionsRef.current;

    const W = canvas.width;
    const H = canvas.height;
    const cx = W / 2;
    const cy = H / 2;
    const maxR = Math.min(W, H) * 0.44;

    // Progress in current cycle
    let progress = pausedProgressRef.current;
    if (isPlaying && startTimeRef.current !== null) {
      const elapsed = (timestamp - startTimeRef.current) / 1000;
      const secondsPerCycle = (60 / bpm) * PERIOD_BEATS;
      progress = (elapsed / secondsPerCycle) % 1;
    }

    // Clear with trail effect
    ctx.fillStyle = "rgba(10, 10, 15, 0.25)";
    ctx.fillRect(0, 0, W, H);

    // Draw center glow
    const centerGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, maxR * 0.08);
    centerGrad.addColorStop(0, "rgba(139, 92, 246, 0.3)");
    centerGrad.addColorStop(1, "rgba(139, 92, 246, 0)");
    ctx.beginPath();
    ctx.arc(cx, cy, maxR * 0.08, 0, TWO_PI);
    ctx.fillStyle = centerGrad;
    ctx.fill();

    const now = Date.now();
    const activeNotes = new Set<number>();

    // Process ripples
    ripplesRef.current = ripplesRef.current.filter((ripple) => {
      const age = (now - ripple.createdAt) / 1000;
      return age < 0.8;
    });

    // Draw ripples
    for (const ripple of ripplesRef.current) {
      const age = (now - ripple.createdAt) / 1000;
      const t = age / 0.8;
      const r = ripple.maxRadius * Math.pow(t, 0.5);
      const alpha = (1 - t) * 0.6;
      ctx.beginPath();
      ctx.arc(ripple.x, ripple.y, r, 0, TWO_PI);
      ctx.strokeStyle = colorWithAlpha(ripple.color, alpha);
      ctx.lineWidth = 2 * (1 - t);
      ctx.stroke();
    }

    for (const track of tracks) {
      const orbitR = maxR * track.radius;

      // Draw orbit ring
      ctx.beginPath();
      ctx.arc(cx, cy, orbitR, 0, TWO_PI);
      ctx.strokeStyle = colorWithAlpha(track.color, 0.12);
      ctx.lineWidth = 1;
      ctx.stroke();

      // Draw beat markers
      for (let b = 0; b < track.beats; b++) {
        const angle = (b / track.beats) * TWO_PI - Math.PI / 2;
        const mx = cx + Math.cos(angle) * orbitR;
        const my = cy + Math.sin(angle) * orbitR;

        const markerGrad = ctx.createRadialGradient(mx, my, 0, mx, my, 5);
        markerGrad.addColorStop(0, colorWithAlpha(track.color, 0.9));
        markerGrad.addColorStop(1, colorWithAlpha(track.color, 0));
        ctx.beginPath();
        ctx.arc(mx, my, 4, 0, TWO_PI);
        ctx.fillStyle = markerGrad;
        ctx.fill();
      }

      // Ball position — each track's ball moves at speed proportional to its beat count
      // All balls complete track.beats beats in one cycle
      const ballAngle = progress * TWO_PI * track.beats - Math.PI / 2;
      const bx = cx + Math.cos(ballAngle) * orbitR;
      const by = cy + Math.sin(ballAngle) * orbitR;

      // Detect beat trigger
      const currentBeat = Math.floor((progress * track.beats) % track.beats);
      const prevBeat = prevBeatRef.current.get(track.id) ?? -1;

      if (isPlaying && currentBeat !== prevBeat) {
        prevBeatRef.current.set(track.id, currentBeat);
        if (!track.muted) {
          playNote(track.pitch, track.waveform, track.volume);
          activeNotes.add(track.pitch);
          ripplesRef.current.push({
            id: generateId(),
            x: bx,
            y: by,
            color: track.color,
            createdAt: now,
            maxRadius: 45,
          });
          const noteNames = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
          const noteName = noteNames[track.pitch % 12];
          floatingNotesRef.current.push({
            id: generateId(),
            x: bx,
            y: by,
            color: track.color,
            symbol: noteName,
            createdAt: now,
          });
          onBeatTrigger({ trackId: track.id, beatIndex: currentBeat, pitch: track.pitch, color: track.color, x: bx, y: by });
        }
      }

      // Draw ball glow trail
      for (let i = 1; i <= 8; i++) {
        const trailAngle = ballAngle - (i * 0.04);
        const tx = cx + Math.cos(trailAngle) * orbitR;
        const ty = cy + Math.sin(trailAngle) * orbitR;
        const alpha = (1 - i / 9) * 0.3;
        ctx.beginPath();
        ctx.arc(tx, ty, 6 * (1 - i / 10), 0, TWO_PI);
        ctx.fillStyle = colorWithAlpha(track.color, alpha);
        ctx.fill();
      }

      // Draw ball
      const ballGrad = ctx.createRadialGradient(bx, by, 0, bx, by, 10);
      ballGrad.addColorStop(0, "#ffffff");
      ballGrad.addColorStop(0.3, track.color);
      ballGrad.addColorStop(1, colorWithAlpha(track.color, 0));
      ctx.beginPath();
      ctx.arc(bx, by, 10, 0, TWO_PI);
      ctx.fillStyle = ballGrad;
      ctx.fill();

      // Outer glow
      const outerGlow = ctx.createRadialGradient(bx, by, 8, bx, by, 22);
      outerGlow.addColorStop(0, colorWithAlpha(track.color, 0.4));
      outerGlow.addColorStop(1, "transparent");
      ctx.beginPath();
      ctx.arc(bx, by, 22, 0, TWO_PI);
      ctx.fillStyle = outerGlow;
      ctx.fill();

      // Beat label next to orbit ring
      const labelAngle = -Math.PI / 2 - 0.1;
      const lx = cx + Math.cos(labelAngle) * (orbitR + 16);
      const ly = cy + Math.sin(labelAngle) * (orbitR + 16);
      ctx.font = "bold 12px 'JetBrains Mono', monospace";
      ctx.fillStyle = colorWithAlpha(track.color, 0.8);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(track.label, lx, ly);
    }

    // Update active notes
    if (isPlaying) {
      onActiveNotesChange(activeNotes);
    }

    // Draw floating note symbols
    floatingNotesRef.current = floatingNotesRef.current.filter((fn) => {
      const age = (now - fn.createdAt) / 1000;
      return age < 1.0;
    });
    for (const fn of floatingNotesRef.current) {
      const age = (now - fn.createdAt) / 1000;
      const t = age / 1.0;
      const alpha = Math.max(0, 1 - t);
      const yOffset = -50 * Math.pow(t, 0.6);
      ctx.font = `bold ${14 - 4 * t}px 'JetBrains Mono', monospace`;
      ctx.fillStyle = colorWithAlpha(fn.color, alpha);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(fn.symbol, fn.x, fn.y + yOffset);
    }

    animRef.current = requestAnimationFrame(draw);
  }, [canvasRef]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleResize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      const ctx = canvas.getContext("2d");
      if (ctx) ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [canvasRef]);

  useEffect(() => {
    if (options.isPlaying) {
      resumeAudio().catch(console.warn);
      startTimeRef.current = performance.now() - (pausedProgressRef.current * (60 / options.bpm) * 1000);
    } else {
      if (startTimeRef.current !== null) {
        const elapsed = (performance.now() - startTimeRef.current) / 1000;
        const secondsPerCycle = (60 / options.bpm) * PERIOD_BEATS;
        pausedProgressRef.current = (elapsed / secondsPerCycle) % 1;
      }
      startTimeRef.current = null;
      prevBeatRef.current.clear();
    }
  }, [options.isPlaying, options.bpm]);

  useEffect(() => {
    if (animRef.current !== null) {
      cancelAnimationFrame(animRef.current);
    }
    animRef.current = requestAnimationFrame(draw);
    return () => {
      if (animRef.current !== null) {
        cancelAnimationFrame(animRef.current);
      }
    };
  }, [draw]);

  const reset = useCallback(() => {
    pausedProgressRef.current = 0;
    startTimeRef.current = null;
    prevBeatRef.current.clear();
    ripplesRef.current = [];
    floatingNotesRef.current = [];
  }, []);

  return { reset };
}
