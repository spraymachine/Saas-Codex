import { redirect } from "next/navigation";
import { getCurrentUserProfile } from "@/lib/auth/guards";

export default async function HomePage() {
  const profile = await getCurrentUserProfile();

  if (!profile) redirect("/login");
  if (profile.role === "instructor") redirect("/i");

  redirect("/dashboard");
}
