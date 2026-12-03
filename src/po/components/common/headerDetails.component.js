class HeaderDetailsComponent {
  get currencyDropdown() {
    return $('.language .dropdown-toggle');
  }

  get euroOption() {
    return $('//a[contains(@href, "currency=EUR")]');
  }

  get poundOption() {
    return $('//a[contains(@href, "currency=GBP")]');
  }

  get dollarOption() {
    return $('//a[contains(@href, "currency=USD")]');
  }

  async openCurrencyDropdown() {
    await this.currencyDropdown.moveTo();
  }

  async selectEuroCurrency() {
    await this.euroOption.waitForClickable();
    await this.euroOption.click();
  }

  async selectPoundCurrency() {
    await this.poundOption.waitForClickable();
    await this.poundOption.click();
  }

  async selectDollarCurrency() {
    await this.dollarOption.waitForClickable();
    await this.dollarOption.click();
  }
}

module.exports = HeaderDetailsComponent;
