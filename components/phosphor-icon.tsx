"use client";

import {
  ArrowRight,
  BellSimple,
  ChalkboardTeacher,
  CheckCircle,
  ClockCountdown,
  Database,
  Gauge,
  GearSix,
  GraduationCap,
  Pulse,
  Rows,
  ShieldCheck,
  UsersThree,
} from "@phosphor-icons/react";

const icons = {
  arrowRight: ArrowRight,
  bell: BellSimple,
  check: CheckCircle,
  clock: ClockCountdown,
  database: Database,
  gauge: Gauge,
  graduation: GraduationCap,
  pulse: Pulse,
  rows: Rows,
  settings: GearSix,
  shield: ShieldCheck,
  teacher: ChalkboardTeacher,
  users: UsersThree,
};

export type PhosphorIconName = keyof typeof icons;

export function PhosphorIcon({
  name,
  className,
  weight = "duotone",
}: {
  name: PhosphorIconName;
  className?: string;
  weight?: "thin" | "light" | "regular" | "bold" | "fill" | "duotone";
}) {
  const Icon = icons[name];
  return <Icon className={className} weight={weight} />;
}
