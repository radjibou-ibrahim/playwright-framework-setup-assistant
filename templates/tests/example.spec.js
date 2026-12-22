
const { test, expect } = require("../fixtures/test");
const path = require("path");
const { pathToFileURL } = require("url");

test.describe("Tests de démonstration", () => {
  test("Vérifier que la page d'accueil est accessible", async ({ page }) => {
    const fichierAccueil = path.resolve(__dirname, "../demo/index.html");
    const urlAccueil = pathToFileURL(fichierAccueil).href;

    await page.goto(urlAccueil);

    await expect(page).toHaveTitle("Application de démonstration");
    await expect(
      page.getByRole("heading", {
        name: "Bienvenue dans notre application de démonstration"
      })
    ).toBeVisible();
  });
});
