const { chromium } = require("/opt/homebrew/lib/node_modules/playwright");

const baseUrl = process.env.SMOKE_BASE_URL || "https://math.aimake.cc";

const routes = [
  { path: "/", text: "生活超市" },
  { path: "/games/make-10", text: "凑十星星" },
  { path: "/games/meteor-math", text: "陨石算术" },
  { path: "/games/shape-puzzle", text: "空间星域" },
  { path: "/games/logic-pattern", text: "逻辑星域" },
  { path: "/games/life-market", text: "生活星域" },
  { path: "/parents", text: "让孩子用游戏理解数学" },
  { path: "/privacy", text: "隐私说明" },
];

async function checkRoute(browser, route, viewport) {
  const page = await browser.newPage({ viewport });
  const consoleMessages = [];
  page.on("console", (msg) => {
    if (msg.type() === "error" || msg.type() === "warning") consoleMessages.push(`${msg.type()}: ${msg.text()}`);
  });
  page.on("pageerror", (error) => consoleMessages.push(`pageerror: ${error.message}`));

  const response = await page.goto(`${baseUrl}${route.path}`, { waitUntil: "networkidle", timeout: 60000 });
  const result = await page.evaluate((expectedText) => ({
    finalUrl: location.href,
    htmlLang: document.documentElement.lang,
    hasSkipLink: !!document.querySelector("a[href='#main-content']"),
    activeNavCount: document.querySelectorAll("nav a[aria-current='page']").length,
    bodyHasExpectedText: document.body.innerText.includes(expectedText),
    navLinks: Array.from(document.querySelectorAll("nav a")).map((link) => link.getAttribute("href")),
    horizontalOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
  }), route.text);

  await page.close();
  return { route: route.path, viewport, httpStatus: response?.status(), ...result, consoleMessages };
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  const results = [];

  for (const route of routes) {
    results.push(await checkRoute(browser, route, { width: 1440, height: 1000 }));
  }

  for (const route of routes) {
    results.push(await checkRoute(browser, route, { width: 390, height: 844 }));
  }

  await browser.close();

  const failures = results.filter((result) => {
    const expectedActiveNavCount = result.route === "/" || result.route === "/parents" || result.route === "/privacy" ? 0 : 1;
    return result.httpStatus !== 200 || !result.bodyHasExpectedText || result.htmlLang !== "zh-CN" || !result.hasSkipLink || result.activeNavCount !== expectedActiveNavCount || result.horizontalOverflow > 1 || result.consoleMessages.length > 0;
  });
  console.log(JSON.stringify({ baseUrl, failures, checked: results.length }, null, 2));
  if (failures.length > 0) process.exit(1);
})();
