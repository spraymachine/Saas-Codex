"use client";

import { useMemo, useState } from "react";
import type { Batch, Customer } from "@/lib/db/schema";
import { getRenewalStatus } from "@/lib/domain/enrollment";

export function ClientManagement({ customers, batches }: { customers: Customer[]; batches: Batch[] }) {
  const [query, setQuery] = useState("");
  const [batchId, setBatchId] = useState("all");
  const [feeStatus, setFeeStatus] = useState("all");

  const filtered = useMemo(
    () =>
      customers.filter((customer) => {
        const matchesQuery = `${customer.full_name} ${customer.phone} ${customer.tags.join(" ")}`.toLowerCase().includes(query.toLowerCase());
        const matchesBatch = batchId === "all" || customer.batch_id === batchId;
        const matchesFee = feeStatus === "all" || customer.fee_status === feeStatus;
        return matchesQuery && matchesBatch && matchesFee;
      }),
    [batchId, customers, feeStatus, query],
  );

  return (
    <section className="space-y-4">
      <div className="ssg-panel grid gap-3 rounded-lg p-4 md:grid-cols-[1.2fr_0.9fr_0.9fr]">
        <input value={query} onChange={(event) => setQuery(event.target.value)} className="ssg-focus rounded-lg border border-slate-300 px-3 py-2.5" placeholder="Search name, phone, tag" />
        <select value={batchId} onChange={(event) => setBatchId(event.target.value)} className="ssg-focus rounded-lg border border-slate-300 px-3 py-2.5">
          <option value="all">All batches</option>
          {batches.map((batch) => (
            <option key={batch.id} value={batch.id}>
              {batch.name}
            </option>
          ))}
        </select>
        <select value={feeStatus} onChange={(event) => setFeeStatus(event.target.value)} className="ssg-focus rounded-lg border border-slate-300 px-3 py-2.5">
          <option value="all">All fee statuses</option>
          <option value="pending">Pending</option>
          <option value="partial">Partial</option>
          <option value="overdue">Overdue</option>
          <option value="paid">Paid</option>
        </select>
      </div>
      <div className="ssg-panel overflow-x-auto rounded-lg">
        <table className="min-w-[980px] w-full border-collapse text-sm">
          <thead className="bg-slate-100 text-left text-slate-600">
            <tr>
              <th className="p-3 text-xs font-semibold uppercase tracking-[0.14em]">Customer / Client</th>
              <th className="p-3 text-xs font-semibold uppercase tracking-[0.14em]">Phone</th>
              <th className="p-3 text-xs font-semibold uppercase tracking-[0.14em]">Batch</th>
              <th className="p-3 text-xs font-semibold uppercase tracking-[0.14em]">Coverage</th>
              <th className="p-3 text-xs font-semibold uppercase tracking-[0.14em]">Next due</th>
              <th className="p-3 text-xs font-semibold uppercase tracking-[0.14em]">Renewal</th>
              <th className="p-3 text-xs font-semibold uppercase tracking-[0.14em]">Fee</th>
              <th className="p-3 text-xs font-semibold uppercase tracking-[0.14em]">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((customer) => (
              <tr key={customer.id} className="border-t border-slate-100 transition hover:bg-slate-50">
                <td className="p-3">
                  <div className="font-medium text-slate-900">{customer.full_name}</div>
                  <div className="mt-1 text-xs text-slate-500">{customer.tags.join(", ")}</div>
                </td>
                <td className="p-3 font-mono text-xs text-slate-700">{customer.phone}</td>
                <td className="p-3 text-slate-700">{batches.find((batch) => batch.id === customer.batch_id)?.name}</td>
                <td className="p-3 font-mono text-xs text-slate-600">{customer.coverage_start} to {customer.coverage_end}</td>
                <td className="p-3 font-mono text-xs text-slate-700">{customer.next_due_date}</td>
                <td className="p-3 capitalize text-slate-700">{getRenewalStatus(customer.next_due_date).replace("-", " ")}</td>
                <td className="p-3">
                  <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-medium capitalize text-emerald-800">{customer.fee_status}</span>
                </td>
                <td className="p-3">
                  <div className="flex gap-2">
                    <button type="button" className="rounded-lg border border-slate-300 px-2.5 py-1.5 font-medium text-slate-700 transition hover:border-emerald-200 hover:bg-emerald-50 active:translate-y-[1px]">Reminder</button>
                    <button type="button" className="rounded-lg border border-slate-300 px-2.5 py-1.5 font-medium text-slate-700 transition hover:bg-slate-50 active:translate-y-[1px]">Edit</button>
                    <button type="button" className="rounded-lg border border-slate-300 px-2.5 py-1.5 font-medium text-slate-700 transition hover:bg-slate-50 active:translate-y-[1px]">Deactivate</button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={8} className="p-8 text-center text-slate-500">
                  No matching customers. Clear filters or import a fresh batch list.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </section>
  );
}
