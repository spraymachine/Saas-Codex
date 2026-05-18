import { describe, expect, it } from "vitest";
import { calculateCoverage, getRenewalStatus } from "@/lib/domain/enrollment";

describe("calculateCoverage", () => {
  it("uses shared batch cycle for batch model", () => {
    expect(
      calculateCoverage({
        enrollmentModel: "batch",
        billingPeriodType: "four_week",
        joiningDate: "2026-06-10",
        cycleStart: "2026-06-01",
        cycleEnd: "2026-06-28",
        feeDueDate: "2026-06-01",
      }),
    ).toEqual({
      coverageStart: "2026-06-01",
      coverageEnd: "2026-06-28",
      nextDueDate: "2026-06-01",
    });
  });

  it("uses joining date for rolling four-week model", () => {
    expect(
      calculateCoverage({
        enrollmentModel: "rolling",
        billingPeriodType: "four_week",
        joiningDate: "2026-06-10",
        cycleStart: "2026-06-01",
        cycleEnd: "2026-06-28",
        feeDueDate: "2026-06-01",
      }),
    ).toEqual({
      coverageStart: "2026-06-10",
      coverageEnd: "2026-07-07",
      nextDueDate: "2026-07-08",
    });
  });

  it("marks renewal due soon when the due date is inside seven days", () => {
    expect(getRenewalStatus("2026-06-07", new Date("2026-06-01T10:00:00Z"))).toBe("due-soon");
  });
});
