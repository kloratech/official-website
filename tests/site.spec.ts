import { expect, test } from "@playwright/test";

test("homepage and case study are available", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  expect((await page.goto("/"))?.status()).toBe(200);
  await expect(page.getByRole("heading", { name: /what do you need help with/i })).toBeVisible();
  expect((await page.goto("/work/solar-analytics"))?.status()).toBe(200);
  await expect(page.getByRole("heading", { name: "Solar Analytics" })).toBeVisible();
  expect((await page.goto("/work/not-a-project"))?.status()).toBe(404);
  expect(errors).toEqual([]);
});

test("quote form progresses and displays a delivery error", async ({ page }) => {
  await page.route("**/api/contact", async (route) => {
    await route.fulfill({ status: 503, json: { error: "Delivery is unavailable." } });
  });
  await page.goto("/");
  await page.getByRole("button", { name: "A website Business site, landing page" }).click();
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByLabel("What would you like to achieve?").fill("A test project description");
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByLabel("Your name").fill("Test User");
  await page.getByLabel("Email", { exact: false }).fill("test@example.com");
  await page.getByRole("button", { name: "Get my free quote" }).click();
  await expect(page.getByText("Delivery is unavailable.")).toBeVisible();
});
