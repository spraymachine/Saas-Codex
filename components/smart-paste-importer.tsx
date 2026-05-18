"use client";

import { useMemo, useState } from "react";
import type { Batch, Customer } from "@/lib/db/schema";
import { parseSmartPasteRows, type SmartPasteRow } from "@/lib/domain/smart-paste";

const sampleRows = Array.from({ length: 20 }, (_, index) => `Demo Client ${index + 1}, 98${String(76543210 + index).padStart(8, "0")}, ${index % 2 ? 3000 : 2500}`).join("\n");

export function SmartPasteImporter({ batches, customers }: { batches: Batch[]; customers: Customer[] }) {
  const [batchId, setBatchId] = useState(batches[0]?.id ?? "");
  const [rawText, setRawText] = useState(sampleRows);
  const [skippedPhones, setSkippedPhones] = useState<string[]>([]);
  const existingPhones = useMemo(() => customers.map((customer) => customer.phone), [customers]);
  const rows = useMemo(() => parseSmartPasteRows(rawText, existingPhones), [existingPhones, rawText]);
  const activeRows = rows.filter((row) => !skippedPhones.includes(row.phone));

  return (
    <section className="space-y-4">
      <div className="ssg-panel grid gap-4 rounded-lg p-5 md:grid-cols-[280px_1fr]">
        <label>
          <span className="text-sm font-medium text-slate-800">Target batch</span>
          <select value={batchId} onChange={(event) => setBatchId(event.target.value)} className="ssg-focus mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5">
            {batches.map((batch) => (
              <option key={batch.id} value={batch.id}>
                {batch.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="text-sm font-medium text-slate-800">Paste from WhatsApp, notes or Excel</span>
          <textarea value={rawText} onChange={(event) => setRawText(event.target.value)} className="ssg-focus mt-2 min-h-44 w-full rounded-lg border border-slate-300 p-3 font-mono text-sm leading-6" />
          <span className="mt-2 block text-xs text-slate-500">Preview first. No silent imports.</span>
        </label>
      </div>
      <div className="ssg-panel flex flex-wrap items-center justify-between gap-3 rounded-lg p-4">
        <p className="font-medium text-slate-800"><span className="font-mono text-emerald-700">{activeRows.length}</span> rows ready for preview</p>
        <div className="flex gap-2 text-sm">
          <button type="button" className="rounded-lg border border-slate-300 px-3 py-2 font-medium text-slate-700 transition hover:bg-slate-50 active:translate-y-[1px]">Save draft</button>
          <button type="button" disabled={!batchId || activeRows.length === 0} className="rounded-lg bg-slate-950 px-3 py-2 font-medium text-white transition hover:bg-slate-800 active:translate-y-[1px] disabled:opacity-40">
            Confirm import
          </button>
        </div>
      </div>
      <div className="ssg-panel overflow-x-auto rounded-lg">
        <table className="min-w-[760px] w-full text-sm">
          <thead className="bg-slate-100 text-left text-slate-600">
            <tr>
              <th className="p-3 text-xs font-semibold uppercase tracking-[0.14em]">Name</th>
              <th className="p-3 text-xs font-semibold uppercase tracking-[0.14em]">Phone</th>
              <th className="p-3 text-xs font-semibold uppercase tracking-[0.14em]">Fee</th>
              <th className="p-3 text-xs font-semibold uppercase tracking-[0.14em]">Validation</th>
              <th className="p-3 text-xs font-semibold uppercase tracking-[0.14em]">Action</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <PreviewRow key={`${row.phone}-${index}`} row={row} skipped={skippedPhones.includes(row.phone)} onSkip={() => setSkippedPhones((phones) => [...phones, row.phone])} />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function PreviewRow({ row, skipped, onSkip }: { row: SmartPasteRow; skipped: boolean; onSkip: () => void }) {
  return (
    <tr className={`border-t border-slate-100 transition hover:bg-slate-50 ${skipped ? "opacity-40" : ""}`}>
      <td className="p-3">
        <input className="ssg-focus w-full rounded-lg border border-slate-200 px-2 py-1.5" defaultValue={row.name} />
      </td>
      <td className="p-3">
        <input className="ssg-focus w-full rounded-lg border border-slate-200 px-2 py-1.5 font-mono text-xs" defaultValue={row.phone} />
      </td>
      <td className="p-3">
        <input className="ssg-focus w-full rounded-lg border border-slate-200 px-2 py-1.5 font-mono text-xs" defaultValue={row.feeAmount ?? ""} />
      </td>
      <td className="p-3">
        <span className={row.warnings.length ? "text-slate-600" : "font-medium text-emerald-700"}>{row.warnings.length ? row.warnings.join(", ") : "Ready"}</span>
      </td>
      <td className="p-3">
        <button type="button" onClick={onSkip} className="rounded-lg border border-slate-300 px-2.5 py-1.5 font-medium text-slate-700 transition hover:bg-slate-50 active:translate-y-[1px]">
          Skip
        </button>
      </td>
    </tr>
  );
}
