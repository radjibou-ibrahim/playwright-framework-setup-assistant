
const { test, expect } = require("../templates/fixtures/test");

test.describe("Exemple : authentification", () => {
  test("Connexion avec des identifiants valides", async ({
    page,
    pageConnexion
  }) => {
    await page.goto("/login");

    await pageConnexion.seConnecter(
      process.env.TEST_USERNAME,
      process.env.TEST_PASSWORD
    );

    await expect(page).toHaveURL(/dashboard/);
  });
});
