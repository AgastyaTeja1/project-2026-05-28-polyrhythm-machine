"use client";

import { useMemo } from "react";
import { lcmArray, formatRatio } from "@/lib/utils";
import type { Track } from "@/types";

interface RatioDisplayProps {
  tracks: Track[];
  bpm: number;
}

export function RatioDisplay({ tracks, bpm }: RatioDisplayProps) {
  const info = useMemo(() => {
    const beats = tracks.map((t) => t.beats);
    const cycleBeats = lcmArray(beats);
    const secondsPerBeat = 60 / bpm;
    const cycleDuration = secondsPerBeat * cycleBeats;
    const ratio = formatRatio(beats);
    return { cycleBeats, cycleDuration, ratio };
  }, [tracks, bpm]);

  return (
    <div className="glass-panel rounded-2xl p-4">
      <div className="grid grid-cols-3 gap-3 text-center">
        <div>
          <div className="text-2xl font-bold font-mono bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            {info.ratio}
          </div>
          <div className="text-xs text-white/30 mt-1 uppercase tracking-wider">Ratio</div>
        </div>
        <div>
          <div className="text-2xl font-bold font-mono text-white/80">
            {info.cycleBeats}
          </div>
          <div className="text-xs text-white/30 mt-1 uppercase tracking-wider">LCM beats</div>
        </div>
        <div>
          <div className="text-2xl font-bold font-mono text-white/80">
            {info.cycleDuration.toFixed(1)}s
          </div>
          <div className="text-xs text-white/30 mt-1 uppercase tracking-wider">Cycle</div>
        </div>
      </div>
    </div>
  );
}
