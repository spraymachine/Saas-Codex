export function KpiCard({ label, value, tone }: { label: string; value: string; tone: "lime" | "amber" | "blue" | "neutral" }) {
  const tones = {
    lime: "border-[#6B8F71]",
    amber: "border-[#D4920A]",
    blue: "border-[#4472A8]",
    neutral: "border-[#C4694F]",
  };

  return (
    <div className={`ssg-panel ssg-enter rounded-[14px] border-l-[3px] p-[18px] transition duration-200 hover:-translate-y-0.5 ${tones[tone]}`}>
      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9E8E85]">{label}</p>
      <p className="mt-1.5 font-mono text-[26px] font-bold leading-none text-[#2C2420]">{value}</p>
    </div>
  );
}
