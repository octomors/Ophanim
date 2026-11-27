import { describe, expect, it } from "vitest";
import { calendarCellSize } from "./calendarGeometry";

describe("calendarCellSize", () => {
  it("uses the available ring diameter for long ranges", () => {
    expect(calendarCellSize(378, 53)).toBeCloseTo((378 - 30) / 53);
  });

  it("keeps cells within the prototype's minimum and maximum sizes", () => {
    expect(calendarCellSize(378, 5)).toBe(13);
    expect(calendarCellSize(160, 53)).toBe(3);
  });
});
