from playwright.sync_api import sync_playwright, expect

def run(playwright):
    # Use a mobile viewport
    pixel_4 = playwright.devices['Pixel 4']
    browser = playwright.chromium.launch(headless=True)
    context = browser.new_context(**pixel_4)
    page = context.new_page()

    page.goto("http://localhost:3000/")

    # Check that the hamburger menu is visible
    hamburger_button = page.get_by_test_id("hamburger-button")
    expect(hamburger_button).to_be_visible()

    # Take a screenshot of the initial view
    page.screenshot(path="jules-scratch/verification/mobile_welcome_view.png")

    # Open the hamburger menu
    hamburger_button.click()

    # Check that the mobile menu is visible
    mobile_menu = page.locator('div.md\\:hidden > div.px-2')
    expect(mobile_menu).to_be_visible()

    # Take a screenshot of the open menu
    page.screenshot(path="jules-scratch/verification/mobile_menu_open.png")

    # Click the "Explore Universities" button
    explore_button = page.get_by_role("button", name="Explore Universities")
    explore_button.click()

    # Check that the Explorer View is visible by looking for the heading
    explorer_heading = page.locator('h2:has-text("Explore Universities")')
    expect(explorer_heading).to_be_visible()

    # Take a screenshot of the Explorer View
    page.screenshot(path="jules-scratch/verification/mobile_explorer_view.png")

    browser.close()

with sync_playwright() as playwright:
    run(playwright)