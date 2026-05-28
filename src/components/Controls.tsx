"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { SCALES } from "@/lib/scales";
import type { ScaleName } from "@/types";

interface ControlsProps {
  bpm: number;
  isPlaying: boolean;
  scale: ScaleName;
  rootNote: number;
  masterVolume: number;
  onBpmChange: (bpm: number) => void;
  onTogglePlay: () => void;
  onScaleChange: (scale: ScaleName) => void;
  onRootNoteChange: (note: number) => void;
  onMasterVolumeChange: (vol: number) => void;
  onReset: () => void;
}

const ROOT_NOTES = [
  { label: "C", midi: 60 },
  { label: "C#", midi: 61 },
  { label: "D", midi: 62 },
  { label: "D#", midi: 63 },
  { label: "E", midi: 64 },
  { label: "F", midi: 65 },
  { label: "F#", midi: 66 },
  { label: "G", midi: 67 },
  { label: "G#", midi: 68 },
  { label: "A", midi: 69 },
  { label: "A#", midi: 70 },
  { label: "B", midi: 71 },
];

export function Controls({
  bpm,
  isPlaying,
  scale,
  rootNote,
  masterVolume,
  onBpmChange,
  onTogglePlay,
  onScaleChange,
  onRootNoteChange,
  onMasterVolumeChange,
  onReset,
}: ControlsProps) {
  return (
    <div className="glass-panel rounded-2xl p-5 space-y-5">
      {/* Transport */}
      <div className="flex items-center gap-3">
        <motion.button
          onClick={onTogglePlay}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={cn(
            "flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all duration-200",
            "border border-white/20 shadow-lg",
            isPlaying
              ? "bg-purple-600/80 text-white shadow-purple-500/30 hover:bg-purple-500/80"
              : "bg-white/10 text-white hover:bg-white/20"
          )}
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? (
            <>
              <PauseIcon />
              <span>Pause</span>
            </>
          ) : (
            <>
              <PlayIcon />
              <span>Play</span>
            </>
          )}
        </motion.button>

        <motion.button
          onClick={onReset}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-4 py-3 rounded-xl font-medium text-sm bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/10 transition-all duration-200"
          aria-label="Reset"
        >
          <ResetIcon />
          <span>Reset</span>
        </motion.button>

        {/* BPM display */}
        <div className="ml-auto flex items-center gap-2 bg-black/30 border border-white/10 rounded-xl px-4 py-2">
          <span className="text-purple-400 font-mono text-xl font-bold">{bpm}</span>
          <span className="text-white/40 text-xs">BPM</span>
        </div>
      </div>

      {/* BPM Slider */}
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <label className="text-xs text-white/50 uppercase tracking-wider">Tempo</label>
          <div className="flex items-center gap-1">
            <button
              onClick={() => onBpmChange(bpm - 5)}
              className="w-6 h-6 rounded bg-white/5 text-white/60 hover:bg-white/10 text-xs transition-colors"
              aria-label="Decrease BPM by 5"
            >
              −
            </button>
            <button
              onClick={() => onBpmChange(bpm + 5)}
              className="w-6 h-6 rounded bg-white/5 text-white/60 hover:bg-white/10 text-xs transition-colors"
              aria-label="Increase BPM by 5"
            >
              +
            </button>
          </div>
        </div>
        <input
          type="range"
          min={30}
          max={240}
          value={bpm}
          onChange={(e) => onBpmChange(Number(e.target.value))}
          className="slider w-full"
          aria-label="BPM"
        />
        <div className="flex justify-between text-xs text-white/30">
          <span>30</span>
          <span>240</span>
        </div>
      </div>

      {/* Volume */}
      <div className="space-y-2">
        <label className="text-xs text-white/50 uppercase tracking-wider">Volume</label>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={masterVolume}
          onChange={(e) => onMasterVolumeChange(Number(e.target.value))}
          className="slider w-full"
          aria-label="Master volume"
        />
      </div>

      {/* Scale */}
      <div className="space-y-2">
        <label className="text-xs text-white/50 uppercase tracking-wider">Scale</label>
        <div className="grid grid-cols-4 gap-1.5">
          {(Object.keys(SCALES) as ScaleName[]).map((s) => (
            <button
              key={s}
              onClick={() => onScaleChange(s)}
              className={cn(
                "px-2 py-1.5 rounded-lg text-xs font-medium transition-all duration-150",
                scale === s
                  ? "bg-purple-600/70 text-white border border-purple-400/50"
                  : "bg-white/5 text-white/50 border border-white/5 hover:bg-white/10 hover:text-white/80"
              )}
            >
              {SCALES[s].label}
            </button>
          ))}
        </div>
      </div>

      {/* Root Note */}
      <div className="space-y-2">
        <label className="text-xs text-white/50 uppercase tracking-wider">Root Note</label>
        <div className="grid grid-cols-6 gap-1">
          {ROOT_NOTES.map(({ label, midi }) => (
            <button
              key={midi}
              onClick={() => onRootNoteChange(midi)}
              className={cn(
                "py-1.5 rounded-lg text-xs font-mono font-bold transition-all duration-150",
                rootNote === midi
                  ? "bg-cyan-600/70 text-white border border-cyan-400/50"
                  : "bg-white/5 text-white/40 border border-white/5 hover:bg-white/10 hover:text-white/80",
                label.includes("#") ? "text-[10px]" : ""
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function PlayIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
    </svg>
  );
}

function ResetIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z" />
    </svg>
  );
}
