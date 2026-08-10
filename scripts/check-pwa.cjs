const { chromium } = require("/opt/homebrew/lib/node_modules/playwright");

const baseUrl = process.env.SMOKE_BASE_URL || "https://math.aimake.cc";

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  const messages = [];
  page.on("console", (msg) => {
    if (msg.type() === "error" || msg.type() === "warning") messages.push(`${msg.type()}: ${msg.text()}`);
  });

  const response = await page.goto(`${baseUrl}/`, { waitUntil: "networkidle", timeout: 60000 });
  const head = await page.evaluate(() => ({
    manifest: document.querySelector("link[rel='manifest']")?.getAttribute("href") || null,
    appleIcon: document.querySelector("link[rel='apple-touch-icon']")?.getAttribute("href") || null,
    themeColor: document.querySelector("meta[name='theme-color']")?.getAttribute("content") || null,
  }));

  await page.waitForFunction(async () => {
    if (!("serviceWorker" in navigator)) return false;
    const registration = await navigator.serviceWorker.ready;
    return !!registration.active;
  }, { timeout: 20000 });

  const swState = await page.evaluate(async () => {
    const registration = await navigator.serviceWorker.ready;
    return {
      activeScript: registration.active?.scriptURL || null,
      controller: navigator.serviceWorker.controller?.scriptURL || null,
      cacheNames: await caches.keys(),
    };
  });

  const onlineMessages = [...messages];
  await context.setOffline(true);
  const offlineResponse = await page.goto(`${baseUrl}/games/life-market`, { waitUntil: "networkidle", timeout: 60000 });
  const offlineText = await page.evaluate(() => document.body.innerText.includes("生活星域"));
  const offlineMessages = messages.slice(onlineMessages.length);

  await browser.close();

  const result = { baseUrl, httpStatus: response?.status(), head, swState, offlineStatus: offlineResponse?.status(), offlineText, onlineMessages, offlineMessages };
  console.log(JSON.stringify(result, null, 2));

  if (response?.status() !== 200 || head.manifest !== "/manifest.webmanifest" || head.themeColor !== "#0284c7" || !swState.activeScript || offlineResponse?.status() !== 200 || !offlineText || onlineMessages.length > 0) {
    process.exit(1);
  }
})();
