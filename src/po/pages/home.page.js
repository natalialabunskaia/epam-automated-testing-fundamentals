const BasePage = require('./base.page');

class HomePage extends BasePage {
  async open() {
    await browser.url('/');
  }

  get productListFeatured() {
    return $$(
      '//section[@id="featured"]//div[contains(@class,"thumbnails")]/div',
    );
  }

  get goToCartBtn() {
    return $('//ul[contains(@class, "topcart")]//a[@class="dropdown-toggle"]');
  }

  get firstProductAddToCartBtn() {
    return this.firstProductElem.$('.//a[@class="productcart"]');
  }

  get firstProductElem() {
    return this.productListFeatured[0];
  }

  async getFirstProductName() {
    return this.firstProductElem
      .$('.//a[@class="prdocutname"]')
      .getAttribute('title');
  }

  async clickFirstProductElem() {
    await this.firstProductElem.click();
  }

  async clickFirstProductAddToCartBtn() {
    await this.firstProductAddToCartBtn.click();
  }

  async clickGoToCartBtn() {
    await this.goToCartBtn.click();
  }
}

module.exports = HomePage;
