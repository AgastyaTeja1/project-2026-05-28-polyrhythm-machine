export interface Track {
  id: string;
  beats: number;
  color: string;
  pitch: number; // MIDI note number
  waveform: OscillatorType;
  volume: number;
  muted: boolean;
  radius: number; // orbit radius (0-1 normalized)
  label: string;
}

export interface Ripple {
  id: string;
  x: number;
  y: number;
  color: string;
  createdAt: number;
  maxRadius: number;
}

export interface FloatingNote {
  id: string;
  x: number;
  y: number;
  color: string;
  symbol: string;
  createdAt: number;
}

export type ScaleName =
  | "pentatonic"
  | "major"
  | "minor"
  | "blues"
  | "chromatic"
  | "dorian"
  | "phrygian"
  | "lydian";

export interface Scale {
  name: ScaleName;
  label: string;
  intervals: number[];
}

export interface Preset {
  id: string;
  name: string;
  description: string;
  bpm: number;
  scale: ScaleName;
  tracks: Omit<Track, "id">[];
}

export interface PolyrhythmState {
  tracks: Track[];
  bpm: number;
  isPlaying: boolean;
  scale: ScaleName;
  rootNote: number;
  masterVolume: number;
  showPiano: boolean;
  activeNotes: Set<number>;
}

export type TrackAction =
  | { type: "ADD_TRACK"; track: Track }
  | { type: "REMOVE_TRACK"; id: string }
  | { type: "UPDATE_TRACK"; id: string; updates: Partial<Track> }
  | { type: "TOGGLE_MUTE"; id: string }
  | { type: "SET_BPM"; bpm: number }
  | { type: "SET_PLAYING"; playing: boolean }
  | { type: "SET_SCALE"; scale: ScaleName }
  | { type: "SET_ROOT_NOTE"; note: number }
  | { type: "SET_MASTER_VOLUME"; volume: number }
  | { type: "TOGGLE_PIANO" }
  | { type: "SET_ACTIVE_NOTES"; notes: Set<number> }
  | { type: "LOAD_PRESET"; state: Partial<PolyrhythmState> };

export interface BeatTriggerEvent {
  trackId: string;
  beatIndex: number;
  pitch: number;
  color: string;
  x: number;
  y: number;
}
