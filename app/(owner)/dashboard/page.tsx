import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { KpiCard } from "@/components/kpi-card";
import { PhosphorIcon } from "@/components/phosphor-icon";
import { assertRole, getCurrentUserProfile } from "@/lib/auth/guards";
import { demoBatches, demoCustomers, demoFees } from "@/lib/demo-data";
import { buildDashboardSummary } from "@/lib/domain/dashboard";

export default async function DashboardPage() {
  const profile = assertRole(await getCurrentUserProfile(), ["owner"]);
  const summary = buildDashboardSummary({
    customers: demoCustomers,
    batches: demoBatches,
    fees: demoFees,
    hasUpi: true,
    hasQr: false,
    importDraftCount: 1,
    today: "2026-06-01",
  });

  return (
    <AppShell profile={profile} title="Owner Dashboard">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-[1.25fr_0.9fr_1fr_1fr]">
        <KpiCard label="Active customers / clients" value={String(summary.activeStudentCount)} tone="lime" />
        <KpiCard label="Active batches" value={String(summary.activeBatchCount)} tone="blue" />
        <KpiCard label="Monthly collected" value={`₹${summary.monthlyCollected.toLocaleString("en-IN")}`} tone="neutral" />
        <KpiCard label="Pending dues" value={`₹${summary.pendingDues.toLocaleString("en-IN")}`} tone="amber" />
      </section>
      <section className="mt-6 grid gap-5 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="ssg-panel rounded-[14px] p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9E8E85]">Action queue</p>
              <h3 className="mt-1 text-[16px] font-semibold text-[#2C2420]">Today&apos;s actions</h3>
            </div>
            <span className="rounded-full bg-[#F0DDD7] px-3 py-1.5 text-xs font-medium text-[#A8523B]">{summary.todaysActions.length} open</span>
          </div>
          <div className="mt-4 divide-y divide-[#E8E0D4]">
            {summary.todaysActions.map((action) => (
              <div key={action} className="group flex items-center justify-between gap-4 py-3">
                <div className="flex items-center gap-3">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#FDF0CC] text-[#D4920A]">
                    <PhosphorIcon name="clock" className="h-5 w-5" />
                  </span>
                  <span className="text-[13px] font-medium text-[#2C2420]">{action}</span>
                </div>
                <Link href="/settings" className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#E8E0D4] bg-white px-3 py-2 text-xs font-medium text-[#6B5E56] transition group-hover:border-[#C4694F] group-hover:text-[#C4694F] active:translate-y-[1px]">
                  Open
                  <PhosphorIcon name="arrowRight" className="h-4 w-4" weight="bold" />
                </Link>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[14px] border border-[#2C2420] bg-[#2C2420] p-5 text-white shadow-[0_8px_24px_rgba(44,36,32,0.16)]">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#D4C8C2]">Studio health</p>
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#C4694F] text-white">
              <PhosphorIcon name="shield" className="h-5 w-5" />
            </span>
          </div>
          <h3 className="mt-3 text-[22px] font-semibold">{summary.studioHealth}</h3>
          <p className="mt-3 text-[13px] leading-6 text-[#D4C8C2]">M1 is structured around clean setup, import confidence, and owner visibility before instructor operations begin.</p>
          <div className="mt-6 grid gap-2 text-sm">
            <Link href="/setup" className="rounded-[10px] border border-white/10 px-3 py-2 text-[13px] font-medium text-[#D4C8C2] transition hover:bg-white/[0.06] active:translate-y-[1px]">Guided setup</Link>
            <Link href="/imports" className="rounded-[10px] border border-white/10 px-3 py-2 text-[13px] font-medium text-[#D4C8C2] transition hover:bg-white/[0.06] active:translate-y-[1px]">Smart Paste import</Link>
            <Link href="/clients" className="rounded-[10px] border border-white/10 px-3 py-2 text-[13px] font-medium text-[#D4C8C2] transition hover:bg-white/[0.06] active:translate-y-[1px]">Review renewals</Link>
          </div>
        </div>
      </section>
      <section className="ssg-panel mt-6 rounded-[14px] p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9E8E85]">Operational log</p>
            <h3 className="mt-1 text-[16px] font-semibold text-[#2C2420]">Recent activity</h3>
          </div>
          <span className="font-mono text-xs text-[#9E8E85]">Lite foundation</span>
        </div>
        <div className="mt-5 grid gap-3 text-sm md:grid-cols-[1.2fr_0.9fr] xl:grid-cols-[1.2fr_0.9fr_1fr]">
          {[
            "20 demo customers loaded for import verification.",
            "Growth routes are present but return 403 for Lite.",
            "Batch and rolling fee-cycle logic are enabled.",
          ].map((item) => (
            <p key={item} className="flex min-h-20 items-start gap-3 rounded-[10px] border border-[#E8E0D4] bg-[#FAF7F2] p-4 text-[13px] leading-6 text-[#6B5E56]">
              <PhosphorIcon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-[#6B8F71]" />
              {item}
            </p>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
