const inventoryService = require('../services/inventory.service');

async function getAll(req, res, next) {
  try {
    const items = await inventoryService.findAllInventories();
    res.json(items);
  } catch (err) {
    next(err);
  }
}

async function getById(req, res, next) {
  try {
    const item = await inventoryService.findInventoryById(req.params.id);
    res.json(item);
  } catch (err) {
    next(err);
  }
}

async function addStock(req, res, next) {
  try {
    const { product, quantity } = req.body;
    const updated = await inventoryService.addStock(product, quantity);
    res.json(updated);
  } catch (err) {
    next(err);
  }
}

async function removeStock(req, res, next) {
  try {
    const { product, quantity } = req.body;
    const updated = await inventoryService.removeStock(product, quantity);
    res.json(updated);
  } catch (err) {
    next(err);
  }
}

async function reserve(req, res, next) {
  try {
    const { product, quantity } = req.body;
    const updated = await inventoryService.reserveStock(product, quantity);
    res.json(updated);
  } catch (err) {
    next(err);
  }
}

async function sold(req, res, next) {
  try {
    const { product, quantity } = req.body;
    const updated = await inventoryService.markSold(product, quantity);
    res.json(updated);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAll,
  getById,
  addStock,
  removeStock,
  reserve,
  sold,
};
