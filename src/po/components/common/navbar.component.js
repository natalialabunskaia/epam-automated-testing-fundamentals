class NavbarComponent {
  get loginOrRegisterBtn() {
    return $(
      '//ul[contains(@class, "main_menu")]/li/a[text()="Login or register"]',
    );
  }

  get searchField() {
    return $('//div[contains(@class, "search-bar")]//input');
  }

  get searchBtn() {
    return $('.button-in-search');
  }

  async clickLoginOrRegister() {
    await this.loginOrRegisterBtn.click();
  }

  async searchForProduct(productName) {
    await this.searchField.addValue(productName);
    await this.searchBtn.click();
  }
}

module.exports = NavbarComponent;
