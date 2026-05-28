"use client";

import { useReducer, useCallback } from "react";
import type { PolyrhythmState, TrackAction, Track, ScaleName } from "@/types";
import { TRACK_COLORS } from "@/lib/presets";
import { generateId } from "@/lib/utils";

const DEFAULT_TRACKS: Track[] = [
  {
    id: "t1",
    beats: 3,
    color: TRACK_COLORS[0],
    pitch: 60,
    waveform: "sine",
    volume: 0.7,
    muted: false,
    radius: 0.35,
    label: "3",
  },
  {
    id: "t2",
    beats: 2,
    color: TRACK_COLORS[1],
    pitch: 64,
    waveform: "triangle",
    volume: 0.7,
    muted: false,
    radius: 0.55,
    label: "2",
  },
];

const initialState: PolyrhythmState = {
  tracks: DEFAULT_TRACKS,
  bpm: 80,
  isPlaying: false,
  scale: "pentatonic",
  rootNote: 60,
  masterVolume: 0.8,
  showPiano: true,
  activeNotes: new Set(),
};

function polyrhythmReducer(state: PolyrhythmState, action: TrackAction): PolyrhythmState {
  switch (action.type) {
    case "ADD_TRACK": {
      if (state.tracks.length >= 8) return state;
      return { ...state, tracks: [...state.tracks, action.track] };
    }
    case "REMOVE_TRACK": {
      if (state.tracks.length <= 1) return state;
      return { ...state, tracks: state.tracks.filter((t) => t.id !== action.id) };
    }
    case "UPDATE_TRACK": {
      return {
        ...state,
        tracks: state.tracks.map((t) =>
          t.id === action.id ? { ...t, ...action.updates } : t
        ),
      };
    }
    case "TOGGLE_MUTE": {
      return {
        ...state,
        tracks: state.tracks.map((t) =>
          t.id === action.id ? { ...t, muted: !t.muted } : t
        ),
      };
    }
    case "SET_BPM":
      return { ...state, bpm: Math.max(30, Math.min(240, action.bpm)) };
    case "SET_PLAYING":
      return { ...state, isPlaying: action.playing };
    case "SET_SCALE":
      return { ...state, scale: action.scale };
    case "SET_ROOT_NOTE":
      return { ...state, rootNote: action.note };
    case "SET_MASTER_VOLUME":
      return { ...state, masterVolume: action.volume };
    case "TOGGLE_PIANO":
      return { ...state, showPiano: !state.showPiano };
    case "SET_ACTIVE_NOTES":
      return { ...state, activeNotes: action.notes };
    case "LOAD_PRESET": {
      const presetTracks = action.state.tracks?.map((t) => ({ ...t, id: generateId() })) ?? state.tracks;
      return {
        ...state,
        ...action.state,
        tracks: presetTracks,
        isPlaying: false,
        activeNotes: new Set(),
      };
    }
    default:
      return state;
  }
}

export function usePolyrhythm() {
  const [state, dispatch] = useReducer(polyrhythmReducer, initialState);

  const addTrack = useCallback(() => {
    const trackIdx = state.tracks.length;
    const color = TRACK_COLORS[trackIdx % TRACK_COLORS.length];
    const beats = [2, 3, 4, 5, 6, 7, 8][trackIdx % 7];
    const radii = [0.65, 0.5, 0.36, 0.22, 0.72, 0.42, 0.58, 0.28];
    dispatch({
      type: "ADD_TRACK",
      track: {
        id: generateId(),
        beats,
        color,
        pitch: 60 + trackIdx * 4,
        waveform: "sine",
        volume: 0.65,
        muted: false,
        radius: radii[trackIdx % radii.length],
        label: String(beats),
      },
    });
  }, [state.tracks.length]);

  const removeTrack = useCallback((id: string) => {
    dispatch({ type: "REMOVE_TRACK", id });
  }, []);

  const updateTrack = useCallback((id: string, updates: Partial<Track>) => {
    dispatch({ type: "UPDATE_TRACK", id, updates });
  }, []);

  const toggleMute = useCallback((id: string) => {
    dispatch({ type: "TOGGLE_MUTE", id });
  }, []);

  const setBpm = useCallback((bpm: number) => {
    dispatch({ type: "SET_BPM", bpm });
  }, []);

  const togglePlay = useCallback(() => {
    dispatch({ type: "SET_PLAYING", playing: !state.isPlaying });
  }, [state.isPlaying]);

  const setScale = useCallback((scale: ScaleName) => {
    dispatch({ type: "SET_SCALE", scale });
  }, []);

  const setRootNote = useCallback((note: number) => {
    dispatch({ type: "SET_ROOT_NOTE", note });
  }, []);

  const setMasterVolume = useCallback((volume: number) => {
    dispatch({ type: "SET_MASTER_VOLUME", volume });
  }, []);

  const togglePiano = useCallback(() => {
    dispatch({ type: "TOGGLE_PIANO" });
  }, []);

  const setActiveNotes = useCallback((notes: Set<number>) => {
    dispatch({ type: "SET_ACTIVE_NOTES", notes });
  }, []);

  const loadPresetData = useCallback((presetState: Partial<PolyrhythmState>) => {
    dispatch({ type: "LOAD_PRESET", state: presetState });
  }, []);

  return {
    state,
    addTrack,
    removeTrack,
    updateTrack,
    toggleMute,
    setBpm,
    togglePlay,
    setScale,
    setRootNote,
    setMasterVolume,
    togglePiano,
    setActiveNotes,
    loadPresetData,
  };
}
