import {
  lcm,
  gcd,
  lcmArray,
  formatRatio,
  clamp,
  lerp,
  hexToRgb,
  colorWithAlpha,
  generateId,
} from "@/lib/utils";

describe("gcd", () => {
  it("computes gcd(12, 8) = 4", () => expect(gcd(12, 8)).toBe(4));
  it("computes gcd(7, 5) = 1", () => expect(gcd(7, 5)).toBe(1));
  it("computes gcd(6, 6) = 6", () => expect(gcd(6, 6)).toBe(6));
  it("handles zero: gcd(0, 5) = 5", () => expect(gcd(0, 5)).toBe(5));
});

describe("lcm", () => {
  it("lcm(3, 2) = 6", () => expect(lcm(3, 2)).toBe(6));
  it("lcm(4, 6) = 12", () => expect(lcm(4, 6)).toBe(12));
  it("lcm(5, 5) = 5", () => expect(lcm(5, 5)).toBe(5));
});

describe("lcmArray", () => {
  it("lcmArray([3, 2]) = 6", () => expect(lcmArray([3, 2])).toBe(6));
  it("lcmArray([2, 3, 4]) = 12", () => expect(lcmArray([2, 3, 4])).toBe(12));
  it("lcmArray([2, 3, 5]) = 30", () => expect(lcmArray([2, 3, 5])).toBe(30));
  it("lcmArray([1]) = 1", () => expect(lcmArray([1])).toBe(1));
});

describe("formatRatio", () => {
  it("formats [3, 2] as '3 : 2'", () => expect(formatRatio([3, 2])).toBe("3 : 2"));
  it("formats [4, 3] as '4 : 3'", () => expect(formatRatio([4, 3])).toBe("4 : 3"));
});

describe("clamp", () => {
  it("clamps to max", () => expect(clamp(10, 0, 5)).toBe(5));
  it("clamps to min", () => expect(clamp(-1, 0, 5)).toBe(0));
  it("leaves value in range", () => expect(clamp(3, 0, 5)).toBe(3));
});

describe("lerp", () => {
  it("lerp(0, 10, 0.5) = 5", () => expect(lerp(0, 10, 0.5)).toBe(5));
  it("lerp(0, 10, 0) = 0", () => expect(lerp(0, 10, 0)).toBe(0));
  it("lerp(0, 10, 1) = 10", () => expect(lerp(0, 10, 1)).toBe(10));
});

describe("hexToRgb", () => {
  it("converts #ffffff", () => expect(hexToRgb("#ffffff")).toEqual({ r: 255, g: 255, b: 255 }));
  it("converts #000000", () => expect(hexToRgb("#000000")).toEqual({ r: 0, g: 0, b: 0 }));
  it("converts #8b5cf6 (purple)", () => {
    const result = hexToRgb("#8b5cf6");
    expect(result?.r).toBe(139);
    expect(result?.g).toBe(92);
    expect(result?.b).toBe(246);
  });
  it("returns null for invalid hex", () => expect(hexToRgb("invalid")).toBeNull());
});

describe("colorWithAlpha", () => {
  it("returns rgba string", () => {
    expect(colorWithAlpha("#ffffff", 0.5)).toBe("rgba(255, 255, 255, 0.5)");
  });
  it("falls back to hex on parse error", () => {
    expect(colorWithAlpha("bad", 0.5)).toBe("bad");
  });
});

describe("generateId", () => {
  it("generates a non-empty string", () => {
    const id = generateId();
    expect(typeof id).toBe("string");
    expect(id.length).toBeGreaterThan(0);
  });

  it("generates unique ids", () => {
    const ids = new Set(Array.from({ length: 100 }, () => generateId()));
    expect(ids.size).toBe(100);
  });
});
