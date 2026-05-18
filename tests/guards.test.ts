import { describe, expect, it } from "vitest";
import { assertGrowthPlan } from "@/lib/auth/guards";

describe("assertGrowthPlan", () => {
  it("returns 403 for lite accounts", () => {
    const response = assertGrowthPlan({
      id: "user_1",
      auth_id: "auth_1",
      studio_id: "studio_1",
      name: "Owner",
      email: "owner@example.com",
      role: "owner",
      plan_tier: "lite",
    });

    expect(response?.status).toBe(403);
  });

  it("allows growth accounts", () => {
    const response = assertGrowthPlan({
      id: "user_1",
      auth_id: "auth_1",
      studio_id: "studio_1",
      name: "Owner",
      email: "owner@example.com",
      role: "owner",
      plan_tier: "growth",
    });

    expect(response).toBeNull();
  });
});
