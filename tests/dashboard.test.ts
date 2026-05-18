import { describe, expect, it } from "vitest";
import { buildDashboardSummary } from "@/lib/domain/dashboard";

describe("buildDashboardSummary", () => {
  it("excludes inactive customers from active count", () => {
    const summary = buildDashboardSummary({
      customers: [
        client("1", "active", "2026-06-20"),
        client("2", "inactive", "2026-06-20"),
      ],
      batches: [],
      fees: [],
      hasUpi: true,
      hasQr: true,
      importDraftCount: 0,
      today: "2026-06-01",
    });

    expect(summary.activeStudentCount).toBe(1);
  });

  it("counts pending dues from unpaid and partial fee rows", () => {
    const summary = buildDashboardSummary({
      customers: [],
      batches: [],
      fees: [
        { customer_id: "1", amount_due: 2500, amount_paid: 2500, status: "paid" },
        { customer_id: "2", amount_due: 2500, amount_paid: 1000, status: "partial" },
        { customer_id: "3", amount_due: 3000, amount_paid: 0, status: "pending" },
      ],
      hasUpi: true,
      hasQr: true,
      importDraftCount: 0,
      today: "2026-06-01",
    });

    expect(summary.pendingDues).toBe(4500);
  });

  it("includes setup, renewal and draft actions", () => {
    const summary = buildDashboardSummary({
      customers: [client("1", "active", "2026-05-30")],
      batches: [],
      fees: [],
      hasUpi: false,
      hasQr: false,
      importDraftCount: 2,
      today: "2026-06-01",
    });

    expect(summary.todaysActions).toEqual([
      "Complete UPI and QR setup",
      "1 renewal overdue",
      "2 Smart Paste drafts waiting",
    ]);
  });
});

function client(id: string, status: "active" | "inactive", nextDueDate: string) {
  return {
    id,
    full_name: `Client ${id}`,
    phone: `987654321${id}`,
    tags: [],
    status,
    batch_id: "batch_1",
    membership_type: "regular",
    fee_status: "pending" as const,
    coverage_start: "2026-06-01",
    coverage_end: "2026-06-28",
    next_due_date: nextDueDate,
  };
}
