import { assertGrowthPlan, getCurrentUserProfile } from "@/lib/auth/guards";

export const dynamic = "force-dynamic";

export async function GET() {
  const profile = await getCurrentUserProfile();
  const blocked = assertGrowthPlan(profile);

  if (blocked) {
    return blocked;
  }

  return Response.json({ events: [] });
}
