import { addDays, formatISO, parseISO } from "date-fns";
import type { BillingPeriodType, EnrollmentModel } from "@/lib/db/schema";

export type CoverageInput = {
  enrollmentModel: EnrollmentModel;
  billingPeriodType: BillingPeriodType;
  joiningDate: string;
  cycleStart: string;
  cycleEnd: string;
  feeDueDate: string;
};

export type CoverageWindow = {
  coverageStart: string;
  coverageEnd: string;
  nextDueDate: string;
};

export function calculateCoverage(input: CoverageInput): CoverageWindow {
  if (input.enrollmentModel === "batch") {
    return {
      coverageStart: input.cycleStart,
      coverageEnd: input.cycleEnd,
      nextDueDate: input.feeDueDate,
    };
  }

  const start = parseISO(input.joiningDate);
  const days = input.billingPeriodType === "four_week" ? 27 : 29;
  const end = addDays(start, days);

  return {
    coverageStart: formatISO(start, { representation: "date" }),
    coverageEnd: formatISO(end, { representation: "date" }),
    nextDueDate: formatISO(addDays(end, 1), { representation: "date" }),
  };
}

export function getRenewalStatus(nextDueDate: string, today = new Date()): "current" | "due-soon" | "overdue" {
  const due = parseISO(nextDueDate);
  const todayStart = parseISO(formatISO(today, { representation: "date" }));
  const diffDays = Math.ceil((due.getTime() - todayStart.getTime()) / 86_400_000);

  if (diffDays < 0) return "overdue";
  if (diffDays <= 7) return "due-soon";
  return "current";
}
