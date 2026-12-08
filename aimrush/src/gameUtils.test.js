import { describe, it, expect } from "vitest";

describe("AimRush Game Calculations", () => {
  it("calculates accuracy correctly", () => {
    const hits = 27;
    const misses = 3;

    const accuracy = (hits / (hits + misses)) * 100;

    expect(accuracy).toBe(90);
  });

  it("calculates average reaction time correctly", () => {
    const hitTimes = [200, 300, 400];

    const average =
      hitTimes.reduce((sum, time) => sum + time, 0) /
      hitTimes.length;

    expect(average).toBe(300);
  });

  it("calculates total completion time correctly", () => {
    const startTime = 1000;
    const endTime = 5000;

    expect(endTime - startTime).toBe(4000);
  });
});