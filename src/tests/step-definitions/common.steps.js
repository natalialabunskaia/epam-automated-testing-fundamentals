const { Given } = require('@wdio/cucumber-framework');
const HomePage = require('../../po/pages/home.page');

const homePage = new HomePage();

Given('I am on the "Home" page', async () => {
  await homePage.open();
});
