import Link from "next/link";
import { PhosphorIcon } from "@/components/phosphor-icon";
import { ownerNavigation } from "@/lib/navigation";
import type { UserProfile } from "@/lib/db/schema";

export function AppShell({
  profile,
  title,
  children,
}: {
  profile: UserProfile;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-[100dvh] bg-[#FAF7F2] text-[#2C2420]">
      <aside className="fixed inset-y-0 left-0 hidden w-56 border-r border-white/10 bg-[#2C2420] text-[#D4C8C2] lg:block">
        <div className="border-b border-white/[0.08] px-5 py-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#C4694F] text-white">
                <PhosphorIcon name="pulse" className="h-4 w-4" />
              </span>
              <div>
                <h1 className="text-[15px] font-semibold leading-tight text-white">Studio Set Go</h1>
                <p className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-white/40">Lite Ops</p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-b border-white/[0.06] px-4 py-3">
          <p className="text-xs font-semibold text-white">Apex Dance & Fitness</p>
          <p className="text-[11px] text-white/40">Hyderabad, Telangana</p>
        </div>
        <nav className="space-y-0 py-2">
          <p className="px-4 pb-1 pt-3 text-[9px] font-bold uppercase tracking-[0.18em] text-white/30">Workspace</p>
          {ownerNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-center gap-2.5 border-l-[3px] border-transparent px-4 py-2 text-[13px] font-medium text-[#D4C8C2] transition duration-200 hover:bg-white/[0.06] hover:text-white active:translate-y-[1px]"
            >
              <PhosphorIcon name={item.icon} className="h-[15px] w-[15px] text-[#C4694F]" />
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="lg:pl-56">
        <header className="sticky top-0 border-b border-[#E8E0D4] bg-white px-5 sm:px-7">
          <div className="mx-auto flex h-[58px] max-w-[1400px] flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-[17px] font-semibold text-[#2C2420]">{title}</h2>
              <p className="text-xs text-[#9E8E85]">Milestone 1 · Lite foundation</p>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="hidden items-center gap-2 rounded-[10px] border border-[#E8E0D4] bg-[#FAF7F2] px-3 py-2 text-[#6B5E56] sm:flex">
                <PhosphorIcon name="bell" className="h-4 w-4 text-[#C4694F]" />
                {profile.name}
              </span>
              <Link href="/api/demo-session?role=instructor" className="inline-flex items-center gap-2 rounded-[10px] bg-[#C4694F] px-3 py-2 text-[13px] font-medium text-white transition hover:bg-[#A8523B] active:translate-y-[1px]">
                Instructor view
                <PhosphorIcon name="arrowRight" className="h-4 w-4" weight="bold" />
              </Link>
            </div>
          </div>
          <nav className="mx-auto flex max-w-[1400px] gap-2 overflow-x-auto pb-3 lg:hidden">
            {ownerNavigation.map((item) => (
              <Link key={item.href} href={item.href} className="shrink-0 rounded-[10px] border border-[#E8E0D4] bg-[#FAF7F2] px-3 py-2 text-[13px] font-medium text-[#6B5E56]">
                {item.label}
              </Link>
            ))}
          </nav>
        </header>
        <main className="mx-auto max-w-[1400px] px-5 py-6 sm:px-7">{children}</main>
      </div>
    </div>
  );
}
