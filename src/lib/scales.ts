import type { Scale, ScaleName } from "@/types";

export const SCALES: Record<ScaleName, Scale> = {
  pentatonic: {
    name: "pentatonic",
    label: "Pentatonic",
    intervals: [0, 2, 4, 7, 9],
  },
  major: {
    name: "major",
    label: "Major",
    intervals: [0, 2, 4, 5, 7, 9, 11],
  },
  minor: {
    name: "minor",
    label: "Minor",
    intervals: [0, 2, 3, 5, 7, 8, 10],
  },
  blues: {
    name: "blues",
    label: "Blues",
    intervals: [0, 3, 5, 6, 7, 10],
  },
  chromatic: {
    name: "chromatic",
    label: "Chromatic",
    intervals: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
  },
  dorian: {
    name: "dorian",
    label: "Dorian",
    intervals: [0, 2, 3, 5, 7, 9, 10],
  },
  phrygian: {
    name: "phrygian",
    label: "Phrygian",
    intervals: [0, 1, 3, 5, 7, 8, 10],
  },
  lydian: {
    name: "lydian",
    label: "Lydian",
    intervals: [0, 2, 4, 6, 7, 9, 11],
  },
};

export function midiNoteToFrequency(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export function midiNoteToName(midi: number): string {
  const noteNames = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  const octave = Math.floor(midi / 12) - 1;
  const name = noteNames[midi % 12];
  return `${name}${octave}`;
}

export function getScaleNotes(rootNote: number, scaleName: ScaleName, octaves = 3): number[] {
  const scale = SCALES[scaleName];
  const notes: number[] = [];
  for (let oct = 0; oct < octaves; oct++) {
    for (const interval of scale.intervals) {
      const note = rootNote + oct * 12 + interval;
      if (note <= 127) notes.push(note);
    }
  }
  return notes;
}

export function getTrackNote(
  trackIndex: number,
  rootNote: number,
  scaleName: ScaleName
): number {
  const scaleNotes = getScaleNotes(rootNote, scaleName, 3);
  return scaleNotes[trackIndex % scaleNotes.length] ?? rootNote;
}
