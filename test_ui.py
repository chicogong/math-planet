from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page()
    page.set_viewport_size({"width": 1280, "height": 800})
    print("Navigating to localhost:3000...")
    page.goto('http://localhost:3000')
    page.wait_for_load_state('networkidle')
    print("Taking screenshot...")
    page.screenshot(path='/tmp/math-planet-screenshot.png', full_page=True)
    print("Screenshot saved to /tmp/math-planet-screenshot.png")
    browser.close()
