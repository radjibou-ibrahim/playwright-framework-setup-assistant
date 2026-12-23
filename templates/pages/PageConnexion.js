const { expect } = require("@playwright/test");

class PageConnexion {
  constructor(page) {
    this.page = page;

    this.champNomUtilisateur = page.getByLabel("Username");
    this.champMotDePasse = page.getByLabel("Password");
    this.boutonConnexion = page.getByRole("button", { name: "Login" });
    this.messageErreur = page.getByTestId("login-error");
  }

  async verifierFormulaireVisible() {
    await expect(this.champNomUtilisateur).toBeVisible();
    await expect(this.champMotDePasse).toBeVisible();
    await expect(this.boutonConnexion).toBeVisible();
  }

  async seConnecter(nomUtilisateur, motDePasse) {
    await this.champNomUtilisateur.fill(nomUtilisateur);
    await this.champMotDePasse.fill(motDePasse);
    await this.boutonConnexion.click();
  }

  async obtenirMessageErreur() {
    return this.messageErreur;
  }
}

module.exports = PageConnexion;
