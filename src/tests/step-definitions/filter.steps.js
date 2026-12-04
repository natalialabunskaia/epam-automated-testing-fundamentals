const { When, Then } = require('@wdio/cucumber-framework');

const HomePage = require('../../po/pages/home.page');

const homePage = new HomePage();

When('I select the {string} category', async (categoryName) => {
  await homePage.categoryMenu.clickCategory(categoryName);
});
Then('the category page heading should be displayed', async () => {
  await expect(homePage.heading).toBeDisplayed();
});
Then('the category page heading should be equal to {string}', async (categoryName) => {
  await expect(homePage.heading).toHaveText(categoryName, {
    ignoreCase: true,
  });
});
