
const { test, expect } = require("../templates/fixtures/test");
const PageConnexion = require("./pages/PageConnexion");

test.describe("Exemple : authentification", () => {
  test("Connexion avec des identifiants valides", async ({ page }) => {
    const pageConnexion = new PageConnexion(page);

    await page.goto("/login");

    await pageConnexion.seConnecter(
      process.env.TEST_USERNAME,
      process.env.TEST_PASSWORD
    );

    await expect(page).toHaveURL(/dashboard/);
  });
});
