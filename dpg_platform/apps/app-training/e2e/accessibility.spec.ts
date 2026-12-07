import AxeBuilder from "@axe-core/playwright";
import { expect, Page, test, TestInfo } from "@playwright/test";
import { login, mockExternalMedia } from "./helpers";

// WCAG 2.2 Level A + AA: required, a violation fails the test.
const AA_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
// Level AAA: reported (annotation + attached JSON), not failing. W3C does not
// recommend requiring AAA for entire sites, since some content cannot meet it.
const AAA_TAGS = ["wcag2aaa"];

type Violation = Awaited<ReturnType<AxeBuilder["analyze"]>>["violations"][number];

const summarize = (violations: Violation[]) =>
  violations.map((v) => ({
    rule: v.id,
    impact: v.impact,
    help: v.help,
    helpUrl: v.helpUrl,
    targets: v.nodes.slice(0, 5).map((n) => n.target.join(" ")),
    count: v.nodes.length,
  }));

async function checkPage(page: Page, testInfo: TestInfo, name: string) {
  // Third-party video players are outside this app's control.
  const scan = (tags: string[]) =>
    new AxeBuilder({ page }).withTags(tags).exclude("iframe").analyze();

  const aaa = await scan(AAA_TAGS);
  const aaaFindings = summarize(aaa.violations);
  await testInfo.attach(`${name} - WCAG AAA findings`, {
    body: JSON.stringify(aaaFindings, null, 2),
    contentType: "application/json",
  });
  for (const f of aaaFindings) {
    testInfo.annotations.push({
      type: "WCAG AAA",
      description: `${name}: ${f.rule} (${f.count}) - ${f.help}`,
    });
  }

  const aa = await scan(AA_TAGS);
  const aaFindings = summarize(aa.violations);
  await testInfo.attach(`${name} - WCAG AA violations`, {
    body: JSON.stringify(aaFindings, null, 2),
    contentType: "application/json",
  });
  expect(aaFindings, `${name}: WCAG 2.2 AA violations`).toEqual([]);
}

async function setTheme(page: Page, label: "Light" | "Dark" | "High Contrast") {
  await page.getByText("Settings", { exact: true }).click();
  await page.getByText(label, { exact: true }).click();
}

test.beforeEach(async ({ page }) => {
  await mockExternalMedia(page);
});

test("login page meets WCAG 2.2 AA", async ({ page }, testInfo) => {
  await page.goto("/login");
  await expect(page.getByPlaceholder("Enter Access Key")).toBeVisible();
  await checkPage(page, testInfo, "login");
});

test("login error state meets WCAG 2.2 AA", async ({ page }, testInfo) => {
  await page.goto("/login");
  await page.getByPlaceholder("Enter Access Key").fill("not-a-real-key");
  await page.getByPlaceholder("Enter Access Key").press("Enter");
  await expect(page.getByText("Invalid key. Please try again.")).toBeVisible();
  await checkPage(page, testInfo, "login-error");
});

for (const theme of ["Light", "Dark", "High Contrast"] as const) {
  test(`training page (${theme}) meets WCAG 2.2 AA`, async ({
    page,
    isMobile,
  }, testInfo) => {
    test.skip(
      isMobile && theme !== "Light",
      "theme switching is covered on desktop",
    );
    await login(page);
    await expect(
      page.getByText("Luke Introduction").filter({ visible: true }).first(),
    ).toBeVisible();
    if (theme !== "Light") await setTheme(page, theme);
    await checkPage(page, testInfo, `training-${theme}`);
  });
}

test("settings dialog meets WCAG 2.2 AA", async ({ page, isMobile }, testInfo) => {
  test.skip(isMobile, "settings dialog is covered on desktop");
  await login(page);
  await page.getByText("Settings", { exact: true }).click();
  await expect(page.getByRole("switch", { name: "Lexicon" })).toBeVisible();
  await checkPage(page, testInfo, "settings-dialog");
});
