const productService = require('../services/product.service');

async function create(req, res, next) {
  try {
    const product = await productService.createProduct(req.body.name);
    res.status(201).json(product);
  } catch (err) {
    next(err);
  }
}

module.exports = { create };
