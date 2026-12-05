const { BasePage } = require('./BasePage');

class InventoryPage extends BasePage {
  constructor(page) {
    super(page);
    this.productsLabel = page.getByText('Products', { exact: true });
  }
}

module.exports = { InventoryPage };
