class CategoryMenuComponent {
  get categories() {
    return $$(
      '//section[@id="categorymenu"]' +
        '//ul[contains(@class, "categorymenu")]/li/a[not(text()="Home")]',
    );
  }

  async getCategoryNames() {
    return this.categories.map(async (category) =>
      (await category.getProperty('textContent')).trim(),
    );
  }

  async clickCategory(categoryName) {
    const categoryElem = await $(
      '//section[@id="categorymenu"]' +
        '//ul[contains(@class, "categorymenu")]' +
        `/li/a[contains(text(), "${categoryName}")]`,
    );
    await categoryElem.click();
  }
}

module.exports = CategoryMenuComponent;
