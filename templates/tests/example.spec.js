
const { test, expect } = require("../fixtures/test");

test.describe("Tests de démonstration", () => {
  test("Vérifier que la page d'accueil est accessible", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveURL(/.+/);

    await expect(
      page.getByRole("heading", {
        name: process.env.HOME_HEADING || "Welcome"
      })
    ).toBeVisible();
  });
});
