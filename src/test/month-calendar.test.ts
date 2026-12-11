import { describe, expect, it } from "vitest";
import { monthDays, monthlyCallCount } from "@/lib/month-calendar";

describe("Monthly calendar", () => {
  it("contains exactly 57 booked calls", () => {
    expect(monthlyCallCount).toBe(57);
  });
  it("spreads calls across the full month rather than one week", () => {
    const weeks = [0, 7, 14, 21, 28].map((start) => monthDays.slice(start, start + 7).reduce((total, day) => total + day.calls.length, 0));
    expect(weeks.every((count) => count > 0)).toBe(true);
    expect(monthDays.at(-1)?.calls.length).toBeGreaterThan(0);
  });
});
