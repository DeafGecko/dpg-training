import { Page, expect } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

// Access key that unlocks the Luke topic (B-42) in data/Translation_camp.json.
export const LUKE_KEY = "Luke-26";

const FIXTURE_PDF = fs.readFileSync(
  path.join(__dirname, "fixtures/two-pages.pdf"),
);

export type StoryRow = {
  theme_id: string;
  story_id: number;
  story_title: string;
  story_icon?: string | null;
};

export const stories: StoryRow[] = JSON.parse(
  fs.readFileSync(path.join(__dirname, "../data/Translation_camp.json"), "utf8"),
);

/**
 * Keep tests independent of third-party services:
 * - Dropbox PDFs are answered with a small local 2-page PDF.
 * - Vimeo players are replaced with an empty page.
 * pdf.js itself still loads from its CDN (as in production).
 */
export async function mockExternalMedia(page: Page) {
  await page.route(/dl\.dropboxusercontent\.com|dropbox\.com/, (route) =>
    route.request().resourceType() === "fetch" ||
    route.request().resourceType() === "xhr"
      ? route.fulfill({
          status: 200,
          contentType: "application/pdf",
          headers: { "Access-Control-Allow-Origin": "*" },
          body: FIXTURE_PDF,
        })
      : route.fulfill({ status: 204, body: "" }),
  );
  await page.route(/player\.vimeo\.com|vimeo\.com\/api/, (route) =>
    route.fulfill({
      status: 200,
      contentType: "text/html",
      body: "<!doctype html><html lang='en'><title>Video</title></html>",
    }),
  );
}

export async function login(page: Page, key = LUKE_KEY) {
  await page.goto("/login");
  await page.getByPlaceholder("Enter Access Key").fill(key);
  await page.getByPlaceholder("Enter Access Key").press("Enter");
  await expect(page).toHaveURL(/\/training/);
}

/** Header mode button (Lexicon / Exegesis / Storyboard / Sign Roots). */
export const modeButton = (page: Page, label: string) =>
  page.getByText(label, { exact: true });
