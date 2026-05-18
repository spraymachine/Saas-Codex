import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="grid min-h-[100dvh] place-items-center bg-[linear-gradient(135deg,#F2EDE4_0%,#FAF7F2_60%,#EDE4D8_100%)] px-5">
      <section className="ssg-panel w-full max-w-md rounded-[20px] p-10 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C4694F]">Studio Set Go</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-slate-950">Sign in</h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Demo login is enabled until Supabase credentials are connected. Owner and instructor roles redirect to separate workspaces.
        </p>
        <div className="mt-6 grid gap-3">
          <Link href="/api/demo-session?role=owner" className="rounded-lg bg-slate-950 px-4 py-3 text-center font-medium text-white transition hover:bg-slate-800 active:translate-y-[1px]">
            Continue as owner
          </Link>
          <Link href="/api/demo-session?role=instructor" className="rounded-[10px] border border-[#E8E0D4] bg-[#FAF7F2] px-4 py-3 text-center font-medium text-[#2C2420] transition hover:border-[#C4694F] hover:bg-[#F0DDD7] active:translate-y-[1px]">
            Continue as instructor
          </Link>
        </div>
      </section>
    </main>
  );
}
