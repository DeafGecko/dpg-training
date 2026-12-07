import { expect, test } from "@playwright/test";
import { login, mockExternalMedia, modeButton, stories } from "./helpers";

// The story view layout tested here is the desktop one.
test.skip(({ isMobile }) => isMobile, "desktop layout");

test.beforeEach(async ({ page }) => {
  await mockExternalMedia(page);
});

test.describe("login", () => {
  test("rejects an unknown access key", async ({ page }) => {
    await page.goto("/login");
    await page.getByPlaceholder("Enter Access Key").fill("not-a-real-key");
    await page.getByPlaceholder("Enter Access Key").press("Enter");
    await expect(page.getByText("Invalid key. Please try again.")).toBeVisible();
    await expect(page).toHaveURL(/\/login/);
  });

  test("accepts a valid key and opens the training page", async ({ page }) => {
    await login(page);
    await expect(page.getByText("Luke Introduction")).toBeVisible();
  });
});

test.describe("story view (Luke Introduction)", () => {
  test.beforeEach(async ({ page }) => {
    await login(page);
    await expect(page.getByText("Luke Introduction")).toBeVisible();
  });

  test("mode buttons appear in order: Lexicon, Exegesis, Storyboard, Sign Roots", async ({
    page,
  }) => {
    const labels = ["Lexicon", "Exegesis", "Storyboard", "Sign Roots"];
    const xs: number[] = [];
    for (const label of labels) {
      const box = await modeButton(page, label).boundingBox();
      expect(box, `${label} button`).not.toBeNull();
      xs.push(box!.x);
    }
    expect([...xs].sort((a, b) => a - b)).toEqual(xs);
  });

  test("Exegesis shows one PDF page with previous/next arrows", async ({
    page,
  }) => {
    await modeButton(page, "Exegesis").click();
    await expect(page.locator("canvas")).toHaveCount(1);

    const prev = page.getByLabel("Previous page");
    const next = page.getByLabel("Next page");
    await expect(prev).toHaveAttribute("aria-disabled", "true");
    await expect(next).not.toHaveAttribute("aria-disabled", "true");

    await next.click();
    await expect(prev).not.toHaveAttribute("aria-disabled", "true");
    await expect(next).toHaveAttribute("aria-disabled", "true");
  });

  test("Lexicon scrolls through every PDF page without arrows", async ({
    page,
  }) => {
    await modeButton(page, "Lexicon").click();
    await expect(page.locator("canvas")).toHaveCount(2);
    await expect(page.getByLabel("Next page")).toHaveCount(0);
  });

  test("download button saves the story_icon file from /topics/", async ({
    page,
  }) => {
    const story = stories.find(
      (s) => s.theme_id === "B-42" && s.story_title === "Luke Introduction",
    )!;
    const downloadPromise = page.waitForEvent("download");
    await page.getByLabel("Download story icon").click();
    const download = await downloadPromise;

    expect(download.suggestedFilename()).toBe(story.story_icon);
    expect(download.url()).toContain(`/topics/B-42/${story.story_icon}`);
  });

  test("Settings switches hide a view and the choice survives a reload", async ({
    page,
  }) => {
    await page.getByText("Settings", { exact: true }).click();
    const lexiconSwitch = page.getByRole("switch", { name: "Lexicon" });
    await expect(lexiconSwitch).toHaveAttribute("aria-checked", "true");

    await lexiconSwitch.click();
    await expect(lexiconSwitch).toHaveAttribute("aria-checked", "false");
    await page.keyboard.press("Escape");

    await page.reload();
    await expect(page.getByText("Luke Introduction")).toBeVisible();
    await expect(modeButton(page, "Exegesis")).toBeVisible();
    await expect(modeButton(page, "Lexicon")).toHaveCount(0);
  });
});
