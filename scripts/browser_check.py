"""Run after npm run build and node scripts/offline.mjs. Requires Python Playwright with Chromium."""
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright

dist = Path('dist').resolve()
origin = "http://portfolio.test"
slugs = ["cnh", "gba", "robotic-arm", "sign-quest", "maverick", "iot-sensor-hub", "echo-me", "portable-systems", "meida"]

def local(route):
    url = urlparse(route.request.url)
    if url.netloc != 'portfolio.test':
        route.abort()
        return
    file = (dist / url.path.lstrip("/")).resolve()
    if dist not in file.parents and file != dist:
        route.abort()
        return
    if file.is_dir():
        file = file / "index.html"
    if not file.is_file() and not file.suffix:
        file = dist / "index.html"
    if not file.is_file():
        raise AssertionError(str(file))
    route.fulfill(path=file)

def check(page):
    page.wait_for_selector("h1")
    page.evaluate("async () => { await document.fonts.ready; await Promise.all([...document.images].map(img=>{ img.loading='eager'; return img.decode() })) }")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), page.url
    assert page.locator('h1').count() == 1
    assert not page.locator('video').evaluate_all("(els) => els.some(e => !!e.error)"), page.url

def run():
    errors = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        page = browser.new_page(reduced_motion="reduce")
        page.set_default_timeout(6500)
        page.on('pageerror', lambda err: errors.append(str(err)))
        page.on('console', lambda event: errors.append(event.text) if event.type == 'error' else None)
        page.route("https://fonts.googleapis.com/**", lambda route: route.fulfill(content_type="text/css",body=""))
        page.route(origin + "/**", local)
        for width in [1440, 1024, 768, 390, 320]:
            page.set_viewport_size({"width":width,"height":900})
            page.goto(origin)
            check(page)
            assert page.locator(".project-card").count() == len(slugs)
            page.get_by_role("button",name="List view").click()
            page.wait_for_selector(".work-rows")
            check(page)
            page.get_by_role("button",name="Grid view").click()
            page.locator(".scroll-cue").click()
            assert page.url.endswith('#work')
            assert page.locator('.hero .social-links a').count() == 4
            for slug in slugs:
                page.goto(origin+"/projects/"+slug)
                check(page)
                assert page.locator("link[rel=canonical]").get_attribute("href").endswith("/projects/"+slug)
            print("PASS layouts at",width)
        page.goto(origin)
        page.locator('.project-click').first.click()
        page.wait_for_selector('h1:has-text("Haptic")')
        page.locator(".media-button").first.click()
        page.wait_for_selector("dialog[open]")
        page.keyboard.press("Escape")
        page.locator("dialog").wait_for(state="detached")
        page.locator(".next-project a").click()
        page.wait_for_selector("h1:has-text('Game Boy')")
        page.go_back()
        page.wait_for_selector('h1:has-text("Haptic")')
        page.locator('.detail-nav > a').click()
        page.wait_for_selector('#work')
        page.goto(origin + "/missing")
        page.wait_for_selector('h1:has-text("404")')
        page.goto((dist / "preview.html").as_uri())
        check(page)
        page.locator(".project-click").nth(2).click()
        page.wait_for_selector('h1:has-text("Robotic")')
        check(page)
        page.locator('.detail-nav > a').click()
        page.wait_for_selector('#work')
        page.locator(".project-click").nth(1).click()
        page.wait_for_selector(".visual-gba video")
        for video in page.locator(".visual-gba video").all():
            video.evaluate("v => v.play()")
            page.wait_for_function("v => v.currentTime > 0.1", arg=video.element_handle())
            video.evaluate("v => v.pause()")
        print("PASS both GBA videos")
        browser.close()
    assert not errors, errors
    print('PASS cards, scroll cue, history, lightbox, project navigation, unknown route and local preview')

if __name__ == "__main__":
    run()
