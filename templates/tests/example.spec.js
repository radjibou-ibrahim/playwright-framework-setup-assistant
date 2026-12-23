const { test, expect } = require("../fixtures/test");

test.describe("Tests de démonstration", () => {
  test("La page d'accueil est accessible et correctement structurée", async ({ page }) => {
    const response = await page.goto("/");

    expect(response).not.toBeNull();
    expect(response.status()).toBe(200);

    await expect(page).toHaveTitle("Application de démonstration");

    await expect(
      page.getByRole("heading", {
        name: "Bienvenue dans notre application de démonstration"
      })
    ).toBeVisible();

    await expect(page.locator("main p")).toHaveText(
      "Cette page permet de vérifier le fonctionnement de Playwright."
    );

    const compatMode = await page.evaluate(() => document.compatMode);
    expect(compatMode).toBe("CSS1Compat");
  });

  test("Une route inexistante retourne une réponse 404", async ({ page }) => {
    const response = await page.goto("/route-inexistante");

    expect(response).not.toBeNull();
    expect(response.status()).toBe(404);
    await expect(page.locator("body")).toContainText("404 - Page introuvable");
  });
});
