const BasePage = require('./base.page');

class AccountPage extends BasePage {
  get userName() {
    return $('.subtext');
  }
}

module.exports = AccountPage;
