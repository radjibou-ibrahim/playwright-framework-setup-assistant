
class PageProduits {
  constructor(page) {
    this.page = page;

    this.titreProduits = page.getByRole("heading", {
      name: process.env.PRODUCTS_HEADING || "Products"
    });

    this.listeProduits = page.locator(
      process.env.PRODUCTS_LIST_SELECTOR || '[data-testid="products-list"]'
    );

    this.compteurPanier = page.locator(
      process.env.CART_COUNTER_SELECTOR || '[data-testid="cart-count"]'
    );

    this.boutonPanier = page.getByRole("link", {
      name: process.env.CART_LINK_LABEL || "Cart"
    });
  }

  async ouvrirPanier() {
    await this.boutonPanier.click();
  }

  async obtenirNombreProduitsPanier() {
    return await this.compteurPanier.textContent();
  }

  async verifierAffichageProduits() {
    await this.titreProduits.waitFor({
      state: "visible"
    });
  }
}

module.exports = PageProduits;
