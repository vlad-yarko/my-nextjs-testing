import { test, expect } from "@playwright/test"


test.describe("Form Page", () => {

    test.beforeEach(async ({ page }) => {
        await page.goto("/form")
    })

    test("should have correct metadata", async ({ page }) => {
        await expect(page).toHaveTitle("My form")
    })

    test("should have correct elements", async ({ page }) => {
        await expect(page.getByRole("heading", {name: "Form"})).toBeVisible()
        await expect(page.getByPlaceholder("input field")).toBeVisible()
        await expect(page.getByTestId("output")).toHaveCount(1)
    })

    test("input and output should be empty", async ({ page }) => {
        const inputField = page.getByPlaceholder('input field')
        const output = page.getByTestId("output")

        await expect(inputField).toBeEmpty()
        await expect(output).toBeEmpty()
    })

    test("input field should be typable and output show content", async ({ page }) => {
        const inputField = page.getByPlaceholder('input field')
        const output = page.getByTestId('output')

        inputField.fill("yep")

        await expect(inputField).toHaveValue("yep")
        await expect(output).toHaveText("yep")
    })
})
