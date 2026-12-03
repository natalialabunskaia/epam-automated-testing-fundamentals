const BasePage = require('./base.page');

class ProductPage extends BasePage {
  get productPriceElem() {
    return $('.productfilneprice');
  }

  get productTitle() {
    return $('.productname > .bgnone');
  }

  async getProductPrice() {
    return this.productPriceElem.getText();
  }
}

module.exports = ProductPage;
