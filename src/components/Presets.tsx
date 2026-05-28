"use client";

import { motion } from "framer-motion";
import { PRESETS } from "@/lib/presets";
import type { Preset, PolyrhythmState } from "@/types";
import { cn } from "@/lib/utils";

interface PresetsProps {
  onLoad: (state: Partial<PolyrhythmState>) => void;
  activePresetId: string | null;
}

export function Presets({ onLoad, activePresetId }: PresetsProps) {
  const handleLoad = (preset: Preset) => {
    onLoad({
      tracks: preset.tracks as PolyrhythmState["tracks"],
      bpm: preset.bpm,
      scale: preset.scale,
    });
  };

  return (
    <div className="glass-panel rounded-2xl p-5">
      <h2 className="text-sm font-bold text-white/70 uppercase tracking-wider mb-3">
        Presets
      </h2>
      <div className="grid grid-cols-1 gap-2">
        {PRESETS.map((preset) => (
          <motion.button
            key={preset.id}
            onClick={() => handleLoad(preset)}
            whileHover={{ scale: 1.01, x: 2 }}
            whileTap={{ scale: 0.99 }}
            className={cn(
              "w-full text-left rounded-xl p-3 border transition-all duration-150",
              activePresetId === preset.id
                ? "bg-purple-600/20 border-purple-500/40 text-white"
                : "bg-white/5 border-white/5 text-white/70 hover:bg-white/8 hover:border-white/10"
            )}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="font-semibold text-sm">{preset.name}</div>
                <div className="text-xs text-white/40 mt-0.5">{preset.description}</div>
              </div>
              <div className="flex flex-col items-end gap-1 flex-shrink-0">
                <span className="text-xs font-mono text-purple-400">{preset.bpm} bpm</span>
                <div className="flex gap-1">
                  {preset.tracks.map((t, i) => (
                    <div
                      key={i}
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: t.color }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
