import {
  midiNoteToFrequency,
  midiNoteToName,
  getScaleNotes,
  getTrackNote,
} from "@/lib/scales";

describe("midiNoteToFrequency", () => {
  it("returns 440 Hz for A4 (MIDI 69)", () => {
    expect(midiNoteToFrequency(69)).toBeCloseTo(440, 1);
  });

  it("returns 261.63 Hz for middle C (MIDI 60)", () => {
    expect(midiNoteToFrequency(60)).toBeCloseTo(261.63, 1);
  });

  it("doubles frequency each octave up", () => {
    const low = midiNoteToFrequency(60);
    const high = midiNoteToFrequency(72);
    expect(high / low).toBeCloseTo(2, 5);
  });
});

describe("midiNoteToName", () => {
  it("names middle C correctly", () => {
    expect(midiNoteToName(60)).toBe("C4");
  });

  it("names A4 correctly", () => {
    expect(midiNoteToName(69)).toBe("A4");
  });

  it("handles sharps", () => {
    expect(midiNoteToName(61)).toBe("C#4");
  });
});

describe("getScaleNotes", () => {
  it("returns pentatonic scale with correct intervals", () => {
    const notes = getScaleNotes(60, "pentatonic", 1);
    expect(notes).toEqual([60, 62, 64, 67, 69]);
  });

  it("returns major scale with correct intervals", () => {
    const notes = getScaleNotes(60, "major", 1);
    expect(notes).toEqual([60, 62, 64, 65, 67, 69, 71]);
  });

  it("spans multiple octaves", () => {
    const notes = getScaleNotes(60, "pentatonic", 2);
    expect(notes.length).toBe(10);
  });

  it("all notes are within MIDI range", () => {
    const notes = getScaleNotes(60, "chromatic", 3);
    expect(notes.every((n) => n >= 0 && n <= 127)).toBe(true);
  });
});

describe("getTrackNote", () => {
  it("wraps around scale cyclically", () => {
    const notes = getScaleNotes(60, "pentatonic", 3);
    const n0 = getTrackNote(0, 60, "pentatonic");
    const nFull = getTrackNote(notes.length, 60, "pentatonic");
    expect(n0).toBe(nFull);
  });

  it("returns root note for track 0", () => {
    expect(getTrackNote(0, 60, "pentatonic")).toBe(60);
  });
});
