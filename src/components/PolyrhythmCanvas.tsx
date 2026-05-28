"use client";

import { useRef, useCallback } from "react";
import { useAnimation } from "@/hooks/useAnimation";
import type { Track, BeatTriggerEvent } from "@/types";

interface Props {
  tracks: Track[];
  bpm: number;
  isPlaying: boolean;
  onActiveNotesChange: (notes: Set<number>) => void;
}

export function PolyrhythmCanvas({ tracks, bpm, isPlaying, onActiveNotesChange }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const handleBeatTrigger = useCallback((_event: BeatTriggerEvent) => {
    // Trigger events are handled in the animation hook
  }, []);

  useAnimation(canvasRef, {
    tracks,
    bpm,
    isPlaying,
    onBeatTrigger: handleBeatTrigger,
    onActiveNotesChange,
  });

  return (
    <div className="relative w-full aspect-square max-w-[640px] mx-auto">
      {/* Glassmorphism frame */}
      <div className="absolute inset-0 rounded-2xl border border-white/10 bg-black/20 backdrop-blur-sm overflow-hidden shadow-2xl shadow-purple-900/20">
        <canvas
          ref={canvasRef}
          className="w-full h-full"
          style={{ imageRendering: "pixelated" }}
        />
        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <p className="text-white/20 text-sm font-mono tracking-widest uppercase">
              Press play to start
            </p>
          </div>
        )}
      </div>
      {/* Corner decorations */}
      <div className="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-purple-500/40 rounded-tl" />
      <div className="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-cyan-500/40 rounded-tr" />
      <div className="absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-pink-500/40 rounded-bl" />
      <div className="absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-emerald-500/40 rounded-br" />
    </div>
  );
}
