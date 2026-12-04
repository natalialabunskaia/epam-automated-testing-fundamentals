const { When, Then } = require('@wdio/cucumber-framework');

const LoginPage = require('../../po/pages/login.page');
const HomePage = require('../../po/pages/home.page');
const AccountPage = require('../../po/pages/account.page');

const loginPage = new LoginPage();
const homePage = new HomePage();
const accountPage = new AccountPage();

When(
  'I click the "Login or register" button in the "Navbar" menu',
  async () => {
    await homePage.navbar.clickLoginOrRegister();
  },
);
Then('I should be redirected to the "Login" page', async () => {
  await expect(browser).toHaveUrl(
    'https://automationteststore.com/index.php?rt=account/login',
  );
});
Then('the heading of the Login page should be displayed', async () => {
  await expect(loginPage.heading).toBeDisplayed();
});
Then('the heading should be equal to "ACCOUNT LOGIN"', async () => {
  await expect(loginPage.heading).toHaveText('ACCOUNT LOGIN');
});
When('I fill in the "Login Name" field with a valid login name', async () => {
  await loginPage.setLoginName(process.env.LOGIN_NAME);
});
When('I fill in the "Password" field with a valid password', async () => {
  await loginPage.setPassword(process.env.PASSWORD);
});
When('I click the "Login" button', async () => {
  await loginPage.clickLoginButton();
});
Then('I should be redirected to the "Account" page', async () => {
  await expect(browser).toHaveUrl(
    'https://automationteststore.com/index.php?rt=account/account',
  );
});
Then('the heading of the Account page should be displayed', async () => {
  await expect(accountPage.heading).toBeDisplayed();
});
Then('the heading should be equal to "MY ACCOUNT"', async () => {
  await expect(accountPage.heading).toHaveText('MY ACCOUNT');
});
Then('the account page username should be equal to "Natalia"', async () => {
  await expect(accountPage.userName).toHaveText('Natalia');
});
