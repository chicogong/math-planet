const { chromium } = require("/opt/homebrew/lib/node_modules/playwright");

const baseUrl = process.env.SMOKE_BASE_URL || "https://math.aimake.cc";

async function withPage(browser, path, fn) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const messages = [];
  page.on("console", (msg) => {
    if (msg.type() === "error" || msg.type() === "warning") messages.push(`${msg.type()}: ${msg.text()}`);
  });
  page.on("pageerror", (error) => messages.push(`pageerror: ${error.message}`));
  const response = await page.goto(`${baseUrl}${path}`, { waitUntil: "networkidle", timeout: 60000 });
  const result = await fn(page);
  await page.close();
  return { path, httpStatus: response?.status(), messages, ...result };
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  const results = [];

  results.push(await withPage(browser, "/games/make-10", async (page) => {
    await page.getByRole("button", { name: /开始挑战/ }).click();
    await page.waitForTimeout(400);
    const visibleStars = await page.locator("button").filter({ hasText: /^\d$/ }).count();
    return { ok: visibleStars > 0, detail: `visibleStars=${visibleStars}` };
  }));

  results.push(await withPage(browser, "/games/meteor-math", async (page) => {
    await page.waitForFunction(() => Array.from(document.querySelectorAll("span")).some((span) => /\d+\s*[+-]\s*\d+/.test(span.textContent || "")), { timeout: 6000 });
    const expression = await page.evaluate(() => Array.from(document.querySelectorAll("span")).map((span) => span.textContent || "").find((text) => /\d+\s*[+-]\s*\d+/.test(text)) || "");
    const match = expression.match(/(\d+)\s*([+-])\s*(\d+)/);
    const answer = match ? (match[2] === "+" ? Number(match[1]) + Number(match[3]) : Number(match[1]) - Number(match[3])) : null;
    if (answer === null) return { ok: false, detail: `expression=${expression}` };
    await page.fill("input[placeholder='输入答案开火']", String(answer));
    await page.keyboard.press("Enter");
    await page.waitForTimeout(500);
    const scoreReached = await page.evaluate(() => document.body.innerText.includes("100"));
    return { ok: scoreReached, detail: `expression=${expression}; answer=${answer}` };
  }));

  results.push(await withPage(browser, "/games/life-market", async (page) => {
    await page.getByRole("button", { name: /牛奶/ }).click();
    await page.getByRole("button", { name: /面包/ }).click();
    await page.getByRole("button", { name: /结账并进入下一关/ }).click();
    await page.waitForTimeout(400);
    const moved = await page.evaluate(() => document.body.innerText.includes("野餐清单"));
    return { ok: moved, detail: "selected milk+bread" };
  }));

  for (const path of ["/games/shape-puzzle", "/games/logic-pattern"]) {
    results.push(await withPage(browser, path, async (page) => {
      const buttons = page.locator("button");
      const count = await buttons.count();
      if (count > 0) await buttons.nth(0).click();
      await page.waitForTimeout(200);
      return { ok: count > 0, detail: `buttons=${count}` };
    }));
  }

  await browser.close();
  const failures = results.filter((result) => result.httpStatus !== 200 || !result.ok || result.messages.length > 0);
  console.log(JSON.stringify({ baseUrl, failures, results }, null, 2));
  if (failures.length > 0) process.exit(1);
})();
