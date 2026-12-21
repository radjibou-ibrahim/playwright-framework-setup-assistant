
class PageConnexion {
  constructor(page) {
    this.page = page;

    this.champNomUtilisateur = page.getByLabel(
      process.env.USERNAME_LABEL || "Username"
    );

    this.champMotDePasse = page.getByLabel(
      process.env.PASSWORD_LABEL || "Password"
    );

    this.boutonConnexion = page.getByRole("button", {
      name: process.env.LOGIN_BUTTON_LABEL || "Login"
    });

    this.messageErreur = page.locator(
      process.env.LOGIN_ERROR_SELECTOR || '[data-testid="login-error"]'
    );
  }

  async seConnecter(nomUtilisateur, motDePasse) {
    await this.champNomUtilisateur.fill(nomUtilisateur);
    await this.champMotDePasse.fill(motDePasse);
    await this.boutonConnexion.click();
  }

  async obtenirMessageErreur() {
    return await this.messageErreur.textContent();
  }
}

module.exports = PageConnexion;
