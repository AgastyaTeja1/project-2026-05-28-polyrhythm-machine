/**
 * Tests for the polyrhythm reducer logic (extracted to be testable without hooks).
 */
import type { Track } from "@/types";

const mockTrack = (overrides: Partial<Track> = {}): Track => ({
  id: "test-id",
  beats: 4,
  color: "#8b5cf6",
  pitch: 60,
  waveform: "sine",
  volume: 0.7,
  muted: false,
  radius: 0.5,
  label: "4",
  ...overrides,
});

// Pure reducer logic extracted for testing
function updateTrack(tracks: Track[], id: string, updates: Partial<Track>): Track[] {
  return tracks.map((t) => (t.id === id ? { ...t, ...updates } : t));
}

function removeTrack(tracks: Track[], id: string): Track[] {
  if (tracks.length <= 1) return tracks;
  return tracks.filter((t) => t.id !== id);
}

function toggleMute(tracks: Track[], id: string): Track[] {
  return tracks.map((t) => (t.id === id ? { ...t, muted: !t.muted } : t));
}

describe("Track operations", () => {
  const tracks = [
    mockTrack({ id: "a", beats: 3 }),
    mockTrack({ id: "b", beats: 4 }),
  ];

  describe("updateTrack", () => {
    it("updates only the matching track", () => {
      const result = updateTrack(tracks, "a", { beats: 5 });
      expect(result.find((t) => t.id === "a")?.beats).toBe(5);
      expect(result.find((t) => t.id === "b")?.beats).toBe(4);
    });

    it("leaves unknown id unchanged", () => {
      const result = updateTrack(tracks, "unknown", { beats: 99 });
      expect(result).toEqual(tracks);
    });
  });

  describe("removeTrack", () => {
    it("removes the specified track", () => {
      const result = removeTrack(tracks, "a");
      expect(result.some((t) => t.id === "a")).toBe(false);
    });

    it("does not remove when only 1 track remains", () => {
      const single = [mockTrack({ id: "solo" })];
      const result = removeTrack(single, "solo");
      expect(result).toEqual(single);
    });
  });

  describe("toggleMute", () => {
    it("mutes an unmuted track", () => {
      const result = toggleMute(tracks, "a");
      expect(result.find((t) => t.id === "a")?.muted).toBe(true);
    });

    it("unmutes a muted track", () => {
      const muted = tracks.map((t) => (t.id === "a" ? { ...t, muted: true } : t));
      const result = toggleMute(muted, "a");
      expect(result.find((t) => t.id === "a")?.muted).toBe(false);
    });

    it("does not affect other tracks", () => {
      const result = toggleMute(tracks, "a");
      expect(result.find((t) => t.id === "b")?.muted).toBe(false);
    });
  });
});

describe("BPM validation", () => {
  function clampBpm(bpm: number): number {
    return Math.max(30, Math.min(240, bpm));
  }

  it("clamps below 30 to 30", () => expect(clampBpm(10)).toBe(30));
  it("clamps above 240 to 240", () => expect(clampBpm(300)).toBe(240));
  it("leaves valid BPM unchanged", () => expect(clampBpm(120)).toBe(120));
});
