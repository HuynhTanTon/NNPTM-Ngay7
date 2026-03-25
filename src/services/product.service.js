const Product = require('../models/Product');
const Inventory = require('../models/Inventory');
const { withTransaction } = require('../utils/withTransaction');

async function createProduct(name) {
  return withTransaction(async (session) => {
    const opts = session ? { session } : {};
    const [product] = await Product.create([{ name }], opts);
    await Inventory.create([{ product: product._id }], opts);
    return product;
  });
}

module.exports = { createProduct };
