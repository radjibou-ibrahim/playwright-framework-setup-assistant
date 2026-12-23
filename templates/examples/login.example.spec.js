const { test, expect } = require("../fixtures/test");
const PageConnexion = require("../pages/PageConnexion");

test.describe("Exemple : authentification", () => {
  test("Connexion avec des identifiants valides", async ({ page }) => {
    test.skip(
      !process.env.TEST_USERNAME || !process.env.TEST_PASSWORD,
      "Renseignez TEST_USERNAME et TEST_PASSWORD dans .env pour exécuter cet exemple."
    );

    const pageConnexion = new PageConnexion(page);

    await page.goto("/login");
    await pageConnexion.verifierFormulaireVisible();

    await pageConnexion.seConnecter(
      process.env.TEST_USERNAME,
      process.env.TEST_PASSWORD
    );

    await expect(page).toHaveURL(/dashboard/);
  });
});
