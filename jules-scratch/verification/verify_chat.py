from playwright.sync_api import Page, expect
import os

def test_chat_interface(page: Page):
    # Create a dummy PDF file
    with open("dummy.pdf", "w") as f:
        f.write("dummy pdf content")

    # Navigate to the page
    page.goto("http://localhost:5173/")

    # Upload the dummy PDF
    page.set_input_files('input[type="file"]', "dummy.pdf")

    # Click the analyze button
    page.get_by_role("button", name="Analyze Resume").click()

    # Wait for 5 seconds for the page to load
    page.wait_for_timeout(5000)

    # Take a screenshot
    page.screenshot(path="jules-scratch/verification/verification.png")

    # Clean up the dummy file
    os.remove("dummy.pdf")