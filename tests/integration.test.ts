/**
 * Integration tests: verifying that scale + preset + ratio logic
 * work together correctly end-to-end.
 */
import { PRESETS } from "@/lib/presets";
import { getScaleNotes, midiNoteToFrequency } from "@/lib/scales";
import { lcmArray, formatRatio } from "@/lib/utils";

describe("Polyrhythm math integration", () => {
  describe("Classic 3:2 polyrhythm", () => {
    const preset = PRESETS.find((p) => p.id === "classic-3-2")!;

    it("preset exists", () => expect(preset).toBeDefined());

    it("LCM is 6 (they realign every 6 beats)", () => {
      const beats = preset.tracks.map((t) => t.beats);
      expect(lcmArray(beats)).toBe(6);
    });

    it("ratio is '3 : 2'", () => {
      const ratio = formatRatio(preset.tracks.map((t) => t.beats));
      expect(ratio).toBe("3 : 2");
    });

    it("cycle duration at 80 BPM is correct", () => {
      const cycleBeats = lcmArray(preset.tracks.map((t) => t.beats));
      const secondsPerBeat = 60 / 80;
      const cycleDuration = secondsPerBeat * cycleBeats;
      expect(cycleDuration).toBeCloseTo(4.5, 3);
    });
  });

  describe("Prime trio 2:3:5", () => {
    const preset = PRESETS.find((p) => p.id === "prime-trio")!;

    it("LCM is 30", () => {
      const beats = preset.tracks.map((t) => t.beats);
      expect(lcmArray(beats)).toBe(30);
    });
  });

  describe("Scale notes coverage", () => {
    it("pentatonic + major + minor scales each cover the root", () => {
      for (const scale of ["pentatonic", "major", "minor"] as const) {
        const notes = getScaleNotes(60, scale, 1);
        expect(notes).toContain(60);
      }
    });

    it("all scale frequencies are positive", () => {
      const notes = getScaleNotes(48, "chromatic", 3);
      for (const note of notes) {
        expect(midiNoteToFrequency(note)).toBeGreaterThan(0);
      }
    });

    it("dorian and lydian have distinct note sets", () => {
      const dorian = getScaleNotes(60, "dorian", 1).join(",");
      const lydian = getScaleNotes(60, "lydian", 1).join(",");
      expect(dorian).not.toBe(lydian);
    });
  });

  describe("Cosmic preset 2:3:4:6", () => {
    const preset = PRESETS.find((p) => p.id === "cosmic-pattern")!;

    it("has 4 tracks", () => expect(preset.tracks.length).toBe(4));

    it("LCM is 12", () => {
      const beats = preset.tracks.map((t) => t.beats);
      expect(lcmArray(beats)).toBe(12);
    });
  });
});
