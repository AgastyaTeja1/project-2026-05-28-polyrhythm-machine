"use client";

import { motion } from "framer-motion";
import { midiNoteToName } from "@/lib/scales";

interface PianoKeyboardProps {
  activeNotes: Set<number>;
  rootNote: number;
  trackColors: Map<number, string>;
}

const WHITE_KEY_ORDER = [0, 2, 4, 5, 7, 9, 11]; // C D E F G A B
const BLACK_KEY_ORDER: (number | null)[] = [1, 3, null, 6, 8, 10, null]; // C# D# _ F# G# A# _

export function PianoKeyboard({ activeNotes, rootNote, trackColors }: PianoKeyboardProps) {
  const startOctave = Math.floor(rootNote / 12) - 1;
  const endOctave = startOctave + 3;

  const allWhiteKeys: number[] = [];
  const allBlackKeys: Array<{ midi: number; position: number }> = [];

  let whiteIdx = 0;
  for (let oct = startOctave; oct <= endOctave; oct++) {
    WHITE_KEY_ORDER.forEach((semitone) => {
      allWhiteKeys.push(oct * 12 + semitone);
      whiteIdx++;
    });
    BLACK_KEY_ORDER.forEach((semitone, i) => {
      if (semitone !== null) {
        const position = (oct - startOctave) * 7 + i;
        allBlackKeys.push({ midi: oct * 12 + semitone, position });
      }
    });
  }

  const totalWhite = allWhiteKeys.length;

  return (
    <div className="glass-panel rounded-2xl p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xs font-bold text-white/50 uppercase tracking-wider">
          Active Notes
        </h3>
        <div className="flex items-center gap-2">
          {Array.from(activeNotes).map((note) => (
            <motion.span
              key={note}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="text-xs font-mono px-1.5 py-0.5 rounded"
              style={{
                backgroundColor: (trackColors.get(note) ?? "#8b5cf6") + "33",
                color: trackColors.get(note) ?? "#8b5cf6",
              }}
            >
              {midiNoteToName(note)}
            </motion.span>
          ))}
        </div>
      </div>

      <div className="relative" style={{ height: "70px" }}>
        {/* White keys */}
        <div className="flex gap-px absolute inset-0">
          {allWhiteKeys.map((midi, i) => {
            const isActive = activeNotes.has(midi);
            const color = trackColors.get(midi);
            const isRoot = midi % 12 === rootNote % 12;
            return (
              <div
                key={midi}
                className="flex-1 relative rounded-b-md border transition-all duration-75"
                style={{
                  backgroundColor: isActive
                    ? color ?? "#8b5cf6"
                    : isRoot
                    ? "rgba(255,255,255,0.12)"
                    : "rgba(255,255,255,0.07)",
                  borderColor: isActive
                    ? color ?? "#8b5cf6"
                    : isRoot
                    ? "rgba(255,255,255,0.2)"
                    : "rgba(255,255,255,0.08)",
                  boxShadow: isActive ? `0 0 12px ${color}88` : undefined,
                }}
                title={midiNoteToName(midi)}
              >
                {i % 7 === 0 && (
                  <span
                    className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[8px] text-white/30 font-mono"
                  >
                    C{Math.floor(midi / 12) - 1}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Black keys */}
        {allBlackKeys.map(({ midi, position }) => {
          const isActive = activeNotes.has(midi);
          const color = trackColors.get(midi);
          const keyWidth = 100 / totalWhite;
          const left = (position + 0.65) * keyWidth;

          return (
            <div
              key={midi}
              className="absolute top-0 rounded-b-sm z-10 transition-all duration-75"
              style={{
                width: `${keyWidth * 0.6}%`,
                height: "60%",
                left: `${left}%`,
                backgroundColor: isActive
                  ? color ?? "#8b5cf6"
                  : "rgba(20,20,30,0.95)",
                border: isActive
                  ? `1px solid ${color}`
                  : "1px solid rgba(255,255,255,0.1)",
                boxShadow: isActive ? `0 0 10px ${color}88` : "0 2px 4px rgba(0,0,0,0.5)",
              }}
              title={midiNoteToName(midi)}
            />
          );
        })}
      </div>
    </div>
  );
}
