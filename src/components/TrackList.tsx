"use client";

import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { TRACK_COLORS } from "@/lib/presets";
import type { Track } from "@/types";

interface TrackListProps {
  tracks: Track[];
  onUpdateTrack: (id: string, updates: Partial<Track>) => void;
  onRemoveTrack: (id: string) => void;
  onToggleMute: (id: string) => void;
  onAddTrack: () => void;
}

const WAVEFORMS: { value: OscillatorType; label: string }[] = [
  { value: "sine", label: "Sine" },
  { value: "triangle", label: "Tri" },
  { value: "square", label: "Sq" },
  { value: "sawtooth", label: "Saw" },
];

export function TrackList({
  tracks,
  onUpdateTrack,
  onRemoveTrack,
  onToggleMute,
  onAddTrack,
}: TrackListProps) {
  return (
    <div className="glass-panel rounded-2xl p-5 space-y-3">
      <div className="flex items-center justify-between mb-1">
        <h2 className="text-sm font-bold text-white/70 uppercase tracking-wider">Tracks</h2>
        <span className="text-xs text-white/30">{tracks.length} / 8</span>
      </div>

      <AnimatePresence mode="popLayout">
        {tracks.map((track, i) => (
          <motion.div
            key={track.id}
            layout
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="relative rounded-xl border border-white/8 bg-white/5 overflow-hidden"
            style={{ borderLeftColor: track.color, borderLeftWidth: 3 }}
          >
            <div className="p-3 space-y-2.5">
              {/* Track header */}
              <div className="flex items-center gap-2">
                {/* Color picker */}
                <div className="relative w-6 h-6 flex-shrink-0">
                  <div
                    className="absolute inset-0 rounded-full border border-white/20"
                    style={{ backgroundColor: track.color }}
                  />
                  <select
                    value={track.color}
                    onChange={(e) => onUpdateTrack(track.id, { color: e.target.value })}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full"
                    aria-label="Track color"
                  >
                    {TRACK_COLORS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Track name */}
                <span className="text-xs font-mono text-white/50">Track {i + 1}</span>

                {/* Beats badge */}
                <span
                  className="ml-1 px-2 py-0.5 rounded-full text-xs font-bold font-mono"
                  style={{
                    backgroundColor: track.color + "22",
                    color: track.color,
                    border: `1px solid ${track.color}44`,
                  }}
                >
                  {track.beats} beats
                </span>

                <div className="ml-auto flex items-center gap-1.5">
                  {/* Mute button */}
                  <button
                    onClick={() => onToggleMute(track.id)}
                    className={cn(
                      "px-2 py-1 rounded-lg text-xs font-medium transition-all duration-150",
                      track.muted
                        ? "bg-red-500/20 text-red-400 border border-red-500/30"
                        : "bg-white/5 text-white/40 border border-white/5 hover:bg-white/10"
                    )}
                    aria-label={track.muted ? "Unmute track" : "Mute track"}
                  >
                    {track.muted ? "M" : "—"}
                  </button>

                  {/* Remove button */}
                  <button
                    onClick={() => onRemoveTrack(track.id)}
                    className="w-6 h-6 rounded-lg flex items-center justify-center text-white/20 hover:text-red-400 hover:bg-red-400/10 transition-all duration-150"
                    aria-label="Remove track"
                  >
                    ×
                  </button>
                </div>
              </div>

              {/* Beat count */}
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label className="text-xs text-white/30">Beats</label>
                  <span className="text-xs font-mono" style={{ color: track.color }}>
                    {track.beats}
                  </span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={16}
                  value={track.beats}
                  onChange={(e) =>
                    onUpdateTrack(track.id, {
                      beats: Number(e.target.value),
                      label: String(e.target.value),
                    })
                  }
                  className="slider w-full"
                  style={{ accentColor: track.color }}
                  aria-label={`Track ${i + 1} beat count`}
                />
              </div>

              {/* Volume */}
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label className="text-xs text-white/30">Volume</label>
                  <span className="text-xs font-mono text-white/30">
                    {Math.round(track.volume * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={track.volume}
                  onChange={(e) => onUpdateTrack(track.id, { volume: Number(e.target.value) })}
                  className="slider w-full"
                  style={{ accentColor: track.color }}
                  aria-label={`Track ${i + 1} volume`}
                />
              </div>

              {/* Waveform */}
              <div className="flex gap-1">
                {WAVEFORMS.map((wf) => (
                  <button
                    key={wf.value}
                    onClick={() => onUpdateTrack(track.id, { waveform: wf.value })}
                    className={cn(
                      "flex-1 py-1 rounded-md text-xs font-medium transition-all duration-150",
                      track.waveform === wf.value
                        ? "text-white"
                        : "bg-white/5 text-white/30 hover:text-white/60"
                    )}
                    style={
                      track.waveform === wf.value
                        ? { backgroundColor: track.color + "33", color: track.color }
                        : {}
                    }
                    aria-label={`${wf.label} waveform`}
                  >
                    {wf.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Add track button */}
      {tracks.length < 8 && (
        <motion.button
          onClick={onAddTrack}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-2.5 rounded-xl border border-dashed border-white/10 text-white/30 text-sm hover:border-purple-500/40 hover:text-purple-400 transition-all duration-200 flex items-center justify-center gap-2"
          aria-label="Add track"
        >
          <span className="text-lg leading-none">+</span>
          <span>Add Track</span>
        </motion.button>
      )}
    </div>
  );
}
