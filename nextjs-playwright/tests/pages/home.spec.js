import { test, expect } from "@playwright/test"


test.describe("Home Page", () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/')
    })

    test("should have correct metadata", async ({ page }) => {
        await expect(page).toHaveTitle('Create Next App')
    })

    test("should have correct elementes", async ({ page }) => {
        await expect(
            page.getByRole("heading", {
                name: "Home",
            })
        ).toBeVisible();
        await expect(page.getByRole("link", {name: "form"})).toBeVisible();
    })

    test("should redirect to form page on click", async ({ page }) => {
        await page.getByRole(
            "link",
            {name: "form"}
        ).click()
        await expect(page).toHaveTitle('My form')
    })
})
