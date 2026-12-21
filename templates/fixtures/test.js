
const { test: base, expect } = require("@playwright/test");

const PageConnexion = require("../pages/PageConnexion");
const PageProduits = require("../pages/PageProduits");

const test = base.extend({
  pageConnexion: async ({ page }, use) => {
    const pageConnexion = new PageConnexion(page);
    await use(pageConnexion);
  },

  pageProduits: async ({ page }, use) => {
    const pageProduits = new PageProduits(page);
    await use(pageProduits);
  }
});

module.exports = {
  test,
  expect
};
