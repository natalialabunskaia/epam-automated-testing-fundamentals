const NavbarComponent = require('../components/common/navbar.component');
const HeaderDetailsComponent = require('../components/common/headerDetails.component');
const CategoryMenuComponent = require('../components/common/categoryMenu.component');

class BasePage {
  constructor() {
    this.navbar = new NavbarComponent();
    this.headerDetails = new HeaderDetailsComponent();
    this.categoryMenu = new CategoryMenuComponent();
  }

  get heading() {
    return $('.heading1 > .maintext');
  }
}

module.exports = BasePage;
