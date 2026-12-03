const HomePage = require('../../po/pages/home.page');
const LoginPage = require('../../po/pages/login.page');
const AccountPage = require('../../po/pages/account.page');

const homePage = new HomePage();
const loginPage = new LoginPage();
const accountPage = new AccountPage();

describe('login tests', () => {
  beforeEach(async () => {
    await homePage.open();
  });

  it('Verify that a user can log in with valid credentials', async () => {
    await homePage.navbar.clickLoginOrRegister();

    await expect(browser).toHaveUrl(
      'https://automationteststore.com/index.php?rt=account/login',
    );
    await expect(loginPage.heading).toBeDisplayed();
    await expect(loginPage.heading).toHaveText('ACCOUNT LOGIN');

    await loginPage.setLoginName(process.env.LOGIN_NAME);
    await loginPage.setPassword(process.env.PASSWORD);
    await loginPage.clickLoginButton();

    await expect(browser).toHaveUrl(
      'https://automationteststore.com/index.php?rt=account/account',
    );

    await expect(accountPage.heading).toBeDisplayed();
    await expect(accountPage.heading).toHaveText('MY ACCOUNT');

    await expect(accountPage.userName).toHaveText('Natalia');
  });
});
