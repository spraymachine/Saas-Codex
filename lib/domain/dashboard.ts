import { isBefore, parseISO } from "date-fns";
import type { Batch, Customer } from "@/lib/db/schema";

export type FeeSummary = {
  customer_id: string;
  amount_due: number;
  amount_paid: number;
  status: "paid" | "pending" | "partial" | "overdue";
};

export type DashboardInput = {
  customers: Customer[];
  batches: Batch[];
  fees: FeeSummary[];
  hasUpi: boolean;
  hasQr: boolean;
  importDraftCount: number;
  today: string;
};

export function buildDashboardSummary(input: DashboardInput) {
  const activeCustomers = input.customers.filter((customer) => customer.status === "active");
  const activeBatches = input.batches.filter((batch) => batch.status === "active");
  const pendingFees = input.fees.filter((fee) => fee.status === "pending" || fee.status === "partial" || fee.status === "overdue");
  const monthlyCollected = input.fees.reduce((sum, fee) => sum + fee.amount_paid, 0);
  const pendingDues = pendingFees.reduce((sum, fee) => sum + Math.max(fee.amount_due - fee.amount_paid, 0), 0);
  const today = parseISO(input.today);
  const overdueRenewals = activeCustomers.filter((customer) => isBefore(parseISO(customer.next_due_date), today));
  const todaysActions: string[] = [];

  if (!input.hasUpi || !input.hasQr) {
    todaysActions.push("Complete UPI and QR setup");
  }
  if (overdueRenewals.length) {
    todaysActions.push(`${overdueRenewals.length} renewal${overdueRenewals.length > 1 ? "s" : ""} overdue`);
  }
  if (input.importDraftCount) {
    todaysActions.push(`${input.importDraftCount} Smart Paste draft${input.importDraftCount > 1 ? "s" : ""} waiting`);
  }

  return {
    activeStudentCount: activeCustomers.length,
    activeBatchCount: activeBatches.length,
    monthlyCollected,
    pendingDues,
    studioHealth: calculateStudioHealth(activeCustomers.length, pendingDues, Boolean(input.hasUpi && input.hasQr)),
    todaysActions,
  };
}

function calculateStudioHealth(activeCustomers: number, pendingDues: number, paymentReady: boolean) {
  if (!activeCustomers || !paymentReady) return "Setup needs attention";
  if (pendingDues > 0) return "Collection follow-up needed";
  return "Operational";
}
