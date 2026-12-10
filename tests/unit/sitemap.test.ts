import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/projects/queries", () => ({
  getLastPublishedUpdate: async () => new Date("2026-11-01T00:00:00Z"),
}));

const { default: sitemap } = await import("@/app/sitemap");

describe("sitemap (PRD section 9)", () => {
  it("lists the 10 public URLs, including the app privacy pages with their own lastmod", async () => {
    const entries = await sitemap();
    const urls = entries.map((entry) => entry.url.replace("https://rifaldiradya.com", ""));
    expect(urls).toEqual([
      "/",
      "/id",
      "/work",
      "/id/work",
      "/privacy",
      "/id/privacy",
      "/basabasi/privacy",
      "/id/basabasi/privacy",
      "/kartu-ngobrol/privacy",
      "/id/kartu-ngobrol/privacy",
    ]);

    const basabasi = entries.find((entry) => entry.url.endsWith("/id/basabasi/privacy"));
    expect(basabasi?.lastModified).toEqual(new Date("2026-12-05T00:00:00Z"));
    expect(basabasi?.alternates?.languages).toEqual({
      en: "https://rifaldiradya.com/basabasi/privacy",
      id: "https://rifaldiradya.com/id/basabasi/privacy",
      "x-default": "https://rifaldiradya.com/basabasi/privacy",
    });
  });
});
