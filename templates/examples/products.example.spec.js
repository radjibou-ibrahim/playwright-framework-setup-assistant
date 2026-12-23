const { test, expect } = require("../fixtures/test");
const PageProduits = require("../pages/PageProduits");

test.describe("Exemple : catalogue de produits", () => {
  test("La page des produits et le compteur du panier sont visibles", async ({ page }) => {
    const pageProduits = new PageProduits(page);

    await page.goto("/products");
    await pageProduits.verifierAffichageProduits();

    const nombreProduitsPanier =
      await pageProduits.obtenirNombreProduitsPanier();

    expect(nombreProduitsPanier).toBeGreaterThanOrEqual(0);
  });
});
