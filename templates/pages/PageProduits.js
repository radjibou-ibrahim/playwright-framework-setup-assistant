const { expect } = require("@playwright/test");

class PageProduits {
  constructor(page) {
    this.page = page;

    this.titreProduits = page.getByRole("heading", { name: "Products" });
    this.listeProduits = page.getByTestId("products-list");
    this.compteurPanier = page.getByTestId("cart-count");
    this.boutonPanier = page.getByRole("link", { name: "Cart" });
  }

  async ouvrirPanier() {
    await this.boutonPanier.click();
  }

  async obtenirNombreProduitsPanier() {
    const texte = await this.compteurPanier.textContent();
    const nombre = Number.parseInt((texte || "").trim(), 10);

    if (Number.isNaN(nombre)) {
      throw new Error("Le compteur du panier ne contient pas un nombre valide.");
    }

    return nombre;
  }

  async verifierAffichageProduits() {
    await expect(this.titreProduits).toBeVisible();
    await expect(this.listeProduits).toBeVisible();
  }
}

module.exports = PageProduits;
