"use client";

import { useState, useCallback, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PolyrhythmCanvas } from "@/components/PolyrhythmCanvas";
import { Controls } from "@/components/Controls";
import { TrackList } from "@/components/TrackList";
import { PianoKeyboard } from "@/components/PianoKeyboard";
import { Presets } from "@/components/Presets";
import { RatioDisplay } from "@/components/RatioDisplay";
import { usePolyrhythm } from "@/hooks/usePolyrhythm";
import { setMasterVolume } from "@/lib/audio";
import type { PolyrhythmState } from "@/types";

export default function Home() {
  const {
    state,
    addTrack,
    removeTrack,
    updateTrack,
    toggleMute,
    setBpm,
    togglePlay,
    setScale,
    setRootNote,
    setMasterVolume: setVolume,
    togglePiano,
    setActiveNotes,
    loadPresetData,
  } = usePolyrhythm();

  const [activePresetId, setActivePresetId] = useState<string | null>("classic-3-2");
  const [sidebarTab, setSidebarTab] = useState<"tracks" | "presets">("tracks");
  const resetRef = useRef<(() => void) | null>(null);

  const handleVolumeChange = useCallback(
    (vol: number) => {
      setVolume(vol);
      setMasterVolume(vol);
    },
    [setVolume]
  );

  const handleActiveNotesChange = useCallback(
    (notes: Set<number>) => {
      setActiveNotes(notes);
    },
    [setActiveNotes]
  );

  const handleReset = useCallback(() => {
    if (resetRef.current) resetRef.current();
  }, []);

  const handleLoadPreset = useCallback(
    (presetState: Partial<PolyrhythmState>, presetId?: string) => {
      loadPresetData(presetState);
      if (presetId) setActivePresetId(presetId);
    },
    [loadPresetData]
  );

  const trackColorMap = useMemo(() => {
    const map = new Map<number, string>();
    for (const track of state.tracks) {
      map.set(track.pitch, track.color);
    }
    return map;
  }, [state.tracks]);

  return (
    <div className="min-h-screen p-4 md:p-6 lg:p-8">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-6 flex items-center justify-between"
      >
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold gradient-text tracking-tight">
            Polyrhythm Machine
          </h1>
          <p className="text-white/40 text-sm mt-0.5">
            Math & music in orbital motion
          </p>
        </div>

        <div className="flex items-center gap-3">
          <motion.button
            onClick={togglePiano}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-3 py-2 rounded-xl text-xs font-medium bg-white/5 border border-white/10 text-white/50 hover:text-white hover:bg-white/10 transition-all"
            aria-label="Toggle piano keyboard"
          >
            {state.showPiano ? "Hide" : "Show"} Piano
          </motion.button>

          <div className="flex items-center gap-2 text-xs text-white/30">
            <div
              className={`w-2 h-2 rounded-full transition-colors ${
                state.isPlaying ? "bg-emerald-400 animate-pulse" : "bg-white/20"
              }`}
            />
            {state.isPlaying ? "Playing" : "Stopped"}
          </div>
        </div>
      </motion.header>

      {/* Main layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-5 max-w-[1400px] mx-auto">
        {/* Left: Canvas + Ratio + Piano */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-4"
        >
          <PolyrhythmCanvas
            tracks={state.tracks}
            bpm={state.bpm}
            isPlaying={state.isPlaying}
            onActiveNotesChange={handleActiveNotesChange}
          />

          <RatioDisplay tracks={state.tracks} bpm={state.bpm} />

          <AnimatePresence>
            {state.showPiano && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                <PianoKeyboard
                  activeNotes={state.activeNotes}
                  rootNote={state.rootNote}
                  trackColors={trackColorMap}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Right: Controls + Sidebar */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-4"
        >
          <Controls
            bpm={state.bpm}
            isPlaying={state.isPlaying}
            scale={state.scale}
            rootNote={state.rootNote}
            masterVolume={state.masterVolume}
            onBpmChange={setBpm}
            onTogglePlay={togglePlay}
            onScaleChange={setScale}
            onRootNoteChange={setRootNote}
            onMasterVolumeChange={handleVolumeChange}
            onReset={handleReset}
          />

          {/* Sidebar tabs */}
          <div className="glass-panel rounded-2xl overflow-hidden">
            <div className="flex border-b border-white/10">
              {(["tracks", "presets"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setSidebarTab(tab)}
                  className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider transition-all ${
                    sidebarTab === tab
                      ? "text-white bg-white/8 border-b-2 border-purple-500"
                      : "text-white/30 hover:text-white/60"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="p-4">
              <AnimatePresence mode="wait">
                {sidebarTab === "tracks" ? (
                  <motion.div
                    key="tracks"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.15 }}
                  >
                    <TrackList
                      tracks={state.tracks}
                      onUpdateTrack={updateTrack}
                      onRemoveTrack={removeTrack}
                      onToggleMute={toggleMute}
                      onAddTrack={addTrack}
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="presets"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Presets
                      onLoad={(ps) => handleLoadPreset(ps)}
                      activePresetId={activePresetId}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Info box */}
          <div className="glass-panel rounded-2xl p-4 text-xs text-white/30 space-y-1.5">
            <p className="font-semibold text-white/50">How it works</p>
            <p>
              Each orbital track holds N evenly-spaced beat markers. All tracks share the same
              one-measure cycle — a 3-beat track triggers 3 times while a 2-beat track triggers
              twice, creating a{" "}
              <span className="text-purple-400">3:2 polyrhythm</span>.
            </p>
            <p>
              The <span className="text-cyan-400">LCM</span> shows when all tracks align again.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
