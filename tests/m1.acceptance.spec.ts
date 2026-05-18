import { expect, test } from "@playwright/test";

test("owner demo reaches dashboard", async ({ page }) => {
  await page.context().clearCookies();
  await page.goto("/api/demo-session?role=owner");
  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(page.getByRole("heading", { name: "Owner Dashboard" })).toBeVisible();
});

test("instructor demo reaches instructor workspace", async ({ page }) => {
  await page.context().clearCookies();
  await page.context().addCookies([
    {
      name: "ssg_demo_role",
      value: "instructor",
      domain: "127.0.0.1",
      path: "/",
      httpOnly: true,
      sameSite: "Lax",
    },
    {
      name: "ssg_demo_role",
      value: "instructor",
      domain: "localhost",
      path: "/",
      httpOnly: true,
      sameSite: "Lax",
    },
  ]);
  await page.goto("/i");
  await expect(page).toHaveURL(/\/i$/);
  await expect(page.getByRole("heading", { name: /Hi Aarav Instructor/ })).toBeVisible();
});

test("instructor cannot access owner pages", async ({ page }) => {
  await page.context().addCookies([
    {
      name: "ssg_demo_role",
      value: "instructor",
      domain: "127.0.0.1",
      path: "/",
      httpOnly: true,
      sameSite: "Lax",
    },
    {
      name: "ssg_demo_role",
      value: "instructor",
      domain: "localhost",
      path: "/",
      httpOnly: true,
      sameSite: "Lax",
    },
  ]);

  for (const route of ["/dashboard", "/clients", "/settings", "/programs", "/batches", "/imports"]) {
    await page.goto(route);
    await expect(page).toHaveURL(/\/i$/);
  }
});

test("growth route returns 403 for lite account", async ({ request }) => {
  const response = await request.get("/api/growth/events");
  expect(response.status()).toBe(403);
});
