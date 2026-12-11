import { describe, expect, it } from "vitest";
import { mechanismSteps } from "@/lib/mechanism";

describe("The mechanism", () => {
  it("has exactly three ordered steps", () => {
    expect(mechanismSteps.map((step) => step.n)).toEqual([1, 2, 3]);
  });
});
