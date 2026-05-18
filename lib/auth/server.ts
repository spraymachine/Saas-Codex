import { redirect } from "next/navigation";
import { getCurrentUserProfile } from "@/lib/auth/guards";

export async function redirectForCurrentRole() {
  const profile = await getCurrentUserProfile();

  if (!profile) {
    redirect("/login");
  }

  redirect(profile.role === "instructor" ? "/i" : "/dashboard");
}
