const productService = require('../services/productService');

async function listProducts(req, res) {
  const products = await productService.findAll();
  res.status(200).json(products);
}

async function createProduct(req, res) {
  const product = await productService.create(req.body);
  res.status(201).json(product);
}

module.exports = { listProducts, createProduct };
