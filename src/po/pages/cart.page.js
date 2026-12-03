const BasePage = require('./base.page');

class CartPage extends BasePage {
  getCartProduct(productName) {
    return $(
      `//div[contains(@class, "cart-info")]//a[text()="${productName}"]`,
    );
  }
}

module.exports = CartPage;
