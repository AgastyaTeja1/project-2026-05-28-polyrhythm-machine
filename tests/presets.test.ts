import { PRESETS, TRACK_COLORS } from "@/lib/presets";

describe("PRESETS", () => {
  it("has at least 4 presets", () => {
    expect(PRESETS.length).toBeGreaterThanOrEqual(4);
  });

  it("each preset has a unique id", () => {
    const ids = PRESETS.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("each preset has at least 1 track", () => {
    for (const preset of PRESETS) {
      expect(preset.tracks.length).toBeGreaterThanOrEqual(1);
    }
  });

  it("each track has beats between 2 and 16", () => {
    for (const preset of PRESETS) {
      for (const track of preset.tracks) {
        expect(track.beats).toBeGreaterThanOrEqual(2);
        expect(track.beats).toBeLessThanOrEqual(16);
      }
    }
  });

  it("each track has volume between 0 and 1", () => {
    for (const preset of PRESETS) {
      for (const track of preset.tracks) {
        expect(track.volume).toBeGreaterThanOrEqual(0);
        expect(track.volume).toBeLessThanOrEqual(1);
      }
    }
  });

  it("each preset has BPM between 30 and 240", () => {
    for (const preset of PRESETS) {
      expect(preset.bpm).toBeGreaterThanOrEqual(30);
      expect(preset.bpm).toBeLessThanOrEqual(240);
    }
  });

  it("classic-3-2 preset has 2 tracks with beats 3 and 2", () => {
    const preset = PRESETS.find((p) => p.id === "classic-3-2");
    expect(preset).toBeDefined();
    expect(preset?.tracks[0].beats).toBe(3);
    expect(preset?.tracks[1].beats).toBe(2);
  });
});

describe("TRACK_COLORS", () => {
  it("has at least 8 colors", () => {
    expect(TRACK_COLORS.length).toBeGreaterThanOrEqual(8);
  });

  it("all colors start with #", () => {
    for (const color of TRACK_COLORS) {
      expect(color).toMatch(/^#[0-9a-fA-F]{6}$/);
    }
  });

  it("has no duplicate colors", () => {
    expect(new Set(TRACK_COLORS).size).toBe(TRACK_COLORS.length);
  });
});
