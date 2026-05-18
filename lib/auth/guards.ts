import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { demoInstructorProfile, demoOwnerProfile } from "@/lib/demo-data";
import type { UserProfile, UserRole } from "@/lib/db/schema";
import { createServerSupabaseClient, hasSupabaseEnv } from "@/lib/supabase/server";

export async function getCurrentUserProfile(): Promise<UserProfile | null> {
  if (!hasSupabaseEnv()) {
    const cookieStore = await cookies();
    return cookieStore.get("ssg_demo_role")?.value === "instructor" ? demoInstructorProfile : demoOwnerProfile;
  }

  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  const { data, error } = await supabase
    .from("app_users")
    .select("id, auth_id, studio_id, name, email, role, studios(plan_tier)")
    .eq("auth_id", user.id)
    .single();

  if (error || !data) {
    return null;
  }

  const studio = Array.isArray(data.studios) ? data.studios[0] : data.studios;

  return {
    id: data.id,
    auth_id: data.auth_id,
    studio_id: data.studio_id,
    name: data.name,
    email: data.email,
    role: data.role as UserRole,
    plan_tier: studio?.plan_tier === "growth" ? "growth" : "lite",
  };
}

export function assertRole(profile: UserProfile | null, allowed: UserRole[]) {
  if (!profile) redirect("/login");
  if (!allowed.includes(profile.role)) {
    redirect(profile.role === "instructor" ? "/i" : "/dashboard");
  }
  return profile;
}

export function assertGrowthPlan(profile: UserProfile | null) {
  if (!profile) {
    return new Response("Unauthorized", { status: 401 });
  }
  if (profile.plan_tier !== "growth") {
    return new Response("Growth plan required", { status: 403 });
  }
  return null;
}
