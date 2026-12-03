const BasePage = require('./base.page');

class LoginPage extends BasePage {
  get nameInputField() {
    return $('//input[@name="loginname"]');
  }

  get passwordInputField() {
    return $('//input[@name="password"]');
  }

  get loginButton() {
    return $('//form[contains(@id,"loginFrm" )]//button[@title="Login"]');
  }

  async setLoginName(value) {
    await this.nameInputField.setValue(value);
  }

  async setPassword(value) {
    await this.passwordInputField.setValue(value);
  }

  async clickLoginButton() {
    await this.loginButton.click();
  }
}

module.exports = LoginPage;
