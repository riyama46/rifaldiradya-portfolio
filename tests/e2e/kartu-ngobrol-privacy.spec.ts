import { expect, test } from "@playwright/test";

// CHANGE v2.4.0 acceptance (S-06): the Kartu Ngobrol app privacy policy in both locales, its language
// toggle, its links, and no page at /kartu-ngobrol itself.

test.beforeEach(async ({ context }) => {
  await context.addCookies([
    { name: "consent", value: "denied", url: "http://localhost:3100" },
    { name: "lang_pref", value: "en", url: "http://localhost:3100" },
  ]);
});

for (const { path, lang, title, other, privacy, groupName } of [
  {
    path: "/id/kartu-ngobrol/privacy",
    lang: "id",
    title: "Kebijakan Privasi Kartu Ngobrol: Lebih Dekat",
    other: "/kartu-ngobrol/privacy",
    privacy: "/id/privacy",
    groupName: "Bahasa",
  },
  {
    path: "/kartu-ngobrol/privacy",
    lang: "en",
    title: "Kartu Ngobrol: Lebih Dekat Privacy Policy",
    other: "/id/kartu-ngobrol/privacy",
    privacy: "/privacy",
    groupName: "Language",
  },
] as const) {
  test(`${path} renders the policy in ${lang}`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
    await expect(page).toHaveTitle(title);
    await expect(page.locator("main ul > li")).toHaveCount(6);

    const main = page.locator("main");
    await expect(main.locator(`a[href="${privacy}"]`)).toHaveCount(1);
    await expect(main.locator('a[href="mailto:anyamstudio.id@gmail.com"]')).toHaveCount(1);

    const toggle = page.getByRole("group", { name: groupName }).getByRole("link");
    await expect(toggle).toHaveAttribute("href", other);
  });
}

test("/kartu-ngobrol has no page of its own", async ({ page }) => {
  const response = await page.goto("/kartu-ngobrol");
  expect(response?.status()).toBe(404);
});
