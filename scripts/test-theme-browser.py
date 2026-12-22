#!/usr/bin/env python3
"""Echter Chromium-Test fuer Theme-Umschaltung; benoetigt Python Playwright."""

from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import sys
import threading

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
CHROMIUM = os.environ.get("CHROMIUM_PATH", "/usr/bin/chromium")
SCREENSHOTS = os.environ.get("THEME_SCREENSHOT_DIR")


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, _format, *args):
        pass


class QuietServer(ThreadingHTTPServer):
    def handle_error(self, request, client_address):
        if isinstance(sys.exc_info()[1], ConnectionResetError):
            return
        super().handle_error(request, client_address)


def ready(page, url):
    page.goto(url, wait_until="domcontentloaded", timeout=120_000)
    page.wait_for_function(
        "window.ThemeController && document.querySelector('[data-theme-toggle]')?.dataset.themeBound === 'true'",
        timeout=120_000,
    )


def theme(page):
    return page.evaluate("document.documentElement.dataset.theme")


def css(page, selector, property_name="background-color"):
    return page.locator(selector).first.evaluate(
        "(element, property) => getComputedStyle(element)[property]", property_name
    )


def assert_theme(page, expected):
    assert theme(page) == expected, (theme(page), expected)
    assert page.locator("html").evaluate("el => el.classList.contains('dark')") == (expected == "dark")
    assert page.locator("[data-theme-toggle]").first.get_attribute("aria-pressed") == str(expected == "dark").lower()


def screenshot(page, name):
    if not SCREENSHOTS:
        return
    target = Path(SCREENSHOTS)
    target.mkdir(parents=True, exist_ok=True)
    page.screenshot(path=str(target / name), full_page=False)


def main():
    handler = partial(QuietHandler, directory=str(ROOT))
    server = QuietServer(("127.0.0.1", 0), handler)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    base = f"http://127.0.0.1:{server.server_port}"
    report = {}
    errors = []
    try:
        with sync_playwright() as playwright:
            browser = playwright.chromium.launch(
                executable_path=CHROMIUM,
                headless=True,
                args=["--no-sandbox", "--disable-dev-shm-usage"],
            )
            context = browser.new_context(
                color_scheme="light",
                viewport={"width": 1280, "height": 900},
                ignore_https_errors=True,
            )
            page = context.new_page()
            page.set_default_timeout(30_000)
            page.on("pageerror", lambda error: errors.append(str(error)))
            ready(page, base + "/index.html")
            assert_theme(page, "light")
            assert page.evaluate("localStorage.getItem('afd-portal-theme')") is None
            light_body = css(page, "body")
            light_card = css(page, "#methodik-release > div")
            assert light_body == "rgb(248, 250, 252)", light_body
            assert light_card == "rgb(236, 253, 245)", light_card
            screenshot(page, "index-light.png")

            page.locator("[data-theme-toggle]").click()
            assert_theme(page, "dark")
            assert page.evaluate("localStorage.getItem('afd-portal-theme')") == "dark"
            assert page.locator("[data-theme-label]").inner_text() == "Hell"
            dark_body = css(page, "body")
            dark_card = css(page, "#methodik-release > div")
            assert dark_body == "rgb(17, 28, 47)", dark_body
            assert dark_card == "rgb(2, 44, 34)", dark_card
            assert css(page, "#methodik-release h2", "color") == "rgb(147, 197, 253)"
            assert dark_body != light_body and dark_card != light_card

            page.evaluate("async () => { switchTab('tab-statistik'); await renderStatistics(); }")
            page.wait_for_selector("#statsKpis > div")
            page.wait_for_selector("#statsTotalDataMatrix tr")
            dynamic_card = "#statsKpis > div:first-child"
            assert css(page, dynamic_card) == "rgb(17, 28, 47)"
            assert css(page, dynamic_card + " .text-brand-dark", "color") == "rgb(248, 250, 252)"
            dynamic_badge = "#statsTotalDataMatrix tr:first-child span"
            assert css(page, dynamic_badge) == "rgb(69, 15, 26)"
            assert css(page, dynamic_badge, "color") == "rgb(252, 165, 165)"
            page.locator("#portal").scroll_into_view_if_needed()
            screenshot(page, "index-dark-dynamic.png")
            report["dynamic"] = {
                "kpi_cards": page.locator("#statsKpis > div").count(),
                "matrix_rows": page.locator("#statsTotalDataMatrix tr").count(),
                "card_background": css(page, dynamic_card),
                "badge_background": css(page, dynamic_badge),
            }

            page.reload(wait_until="domcontentloaded", timeout=120_000)
            page.wait_for_function("window.ThemeController && document.querySelector('[data-theme-toggle]')?.dataset.themeBound === 'true'")
            assert_theme(page, "dark")
            page.locator("[data-theme-toggle]").click()
            assert_theme(page, "light")
            assert css(page, "body") == light_body
            assert css(page, "#methodik-release > div") == light_card
            page.reload(wait_until="domcontentloaded", timeout=120_000)
            page.wait_for_function("window.ThemeController && document.querySelector('[data-theme-toggle]')?.dataset.themeBound === 'true'")
            assert_theme(page, "light")
            report["index"] = {"light_body": light_body, "dark_body": dark_body, "light_card": light_card, "dark_card": dark_card, "reload_persistence": True}

            system = browser.new_context(color_scheme="dark", viewport={"width": 1000, "height": 800})
            documents = system.new_page()
            ready(documents, base + "/dokumente/index.html")
            assert_theme(documents, "dark")
            assert css(documents, "body") == "rgb(2, 6, 23)"
            assert css(documents, "ul") == "rgb(15, 23, 42)"
            screenshot(documents, "documents-dark.png")
            documents.locator("[data-theme-toggle]").click()
            assert_theme(documents, "light")
            assert css(documents, "body") == "rgb(248, 250, 252)"
            documents.emulate_media(color_scheme="light")
            documents.wait_for_timeout(150)
            documents.emulate_media(color_scheme="dark")
            documents.wait_for_timeout(150)
            assert_theme(documents, "light")  # Explizite Wahl schlaegt Systemaenderung.
            documents.evaluate("localStorage.removeItem('afd-portal-theme')")
            documents.emulate_media(color_scheme="light")
            documents.wait_for_timeout(150)
            documents.wait_for_function("document.documentElement.dataset.theme === 'light' && !matchMedia('(prefers-color-scheme: dark)').matches")
            documents.emulate_media(color_scheme="dark")
            documents.wait_for_timeout(150)
            documents.wait_for_function("document.documentElement.dataset.theme === 'dark' && matchMedia('(prefers-color-scheme: dark)').matches")
            assert_theme(documents, "dark")
            report["documents"] = {"system_default": True, "explicit_overrides_system": True, "system_listener": True}
            system.close()

            mobile = browser.new_context(color_scheme="light", viewport={"width": 375, "height": 812})
            phone = mobile.new_page()
            ready(phone, base + "/index.html")
            toggle = phone.locator("[data-theme-toggle]")
            assert toggle.is_visible()
            box = toggle.bounding_box()
            assert box and box["x"] >= 0 and box["x"] + box["width"] <= 375, box
            assert phone.evaluate("document.documentElement.scrollWidth <= window.innerWidth + 1")
            toggle.click()
            assert_theme(phone, "dark")
            screenshot(phone, "index-mobile-dark.png")
            report["mobile"] = {"viewport": 375, "toggle_visible": True, "no_horizontal_overflow": True}
            mobile.close()

            redirect = browser.new_context(color_scheme="light")
            redirected = redirect.new_page()
            ready(redirected, base + "/index.html")
            redirected.locator("[data-theme-toggle]").click()
            redirected.goto(base + "/dashboard/statistik.html", wait_until="domcontentloaded", timeout=120_000)
            redirected.wait_for_url("**/index.html#tab-statistik", timeout=120_000)
            redirected.wait_for_function("window.ThemeController")
            assert_theme(redirected, "dark")
            report["dashboard_redirect"] = {"url": redirected.url, "theme_preserved": True}
            redirect.close()
            context.close()
            browser.close()
    finally:
        server.shutdown()
        server.server_close()
        thread.join(timeout=5)

    assert not errors, "Browser-JavaScriptfehler: " + " | ".join(errors)
    report["page_errors"] = errors
    print(json.dumps(report, ensure_ascii=False, indent=2))
    if SCREENSHOTS:
        print("Screenshots:", SCREENSHOTS)


if __name__ == "__main__":
    main()
