const Inventory = require('../models/Inventory');
const { withTransaction } = require('../utils/withTransaction');
const { AppError } = require('../utils/AppError');

const PRODUCT_PATH = { path: 'product', select: 'name' };

async function findAllInventories() {
  return Inventory.find().populate(PRODUCT_PATH).sort({ updatedAt: -1 }).lean();
}

async function findInventoryById(id) {
  const doc = await Inventory.findById(id).populate(PRODUCT_PATH);
  if (!doc) {
    throw new AppError(404, 'Inventory not found');
  }
  return doc;
}

async function addStock(productId, quantity) {
  return withTransaction(async (session) => {
    const opts = { new: true };
    if (session) opts.session = session;
    const updated = await Inventory.findOneAndUpdate(
      { product: productId },
      { $inc: { stock: quantity } },
      opts
    ).populate(PRODUCT_PATH);

    if (!updated) {
      throw new AppError(404, 'Inventory not found for product');
    }
    return updated;
  });
}

async function removeStock(productId, quantity) {
  return withTransaction(async (session) => {
    let q = Inventory.findOne({ product: productId });
    if (session) q = q.session(session);
    const inventory = await q;

    if (!inventory) {
      throw new AppError(404, 'Inventory not found for product');
    }

    if (inventory.stock < quantity) {
      throw new AppError(400, 'Insufficient stock');
    }

    inventory.stock -= quantity;
    await inventory.save(session ? { session } : {});
    let out = Inventory.findById(inventory._id).populate(PRODUCT_PATH);
    if (session) out = out.session(session);
    return out;
  });
}

/**
 * Đặt chỗ: giảm `stock` và tăng `reserved` cùng một lượng.
 * `stock` = lượng chưa giữ chỗ; cần `stock >= quantity`.
 */
async function reserveStock(productId, quantity) {
  return withTransaction(async (session) => {
    let q = Inventory.findOne({ product: productId });
    if (session) q = q.session(session);
    const inventory = await q;

    if (!inventory) {
      throw new AppError(404, 'Inventory not found for product');
    }

    if (inventory.stock < quantity) {
      throw new AppError(400, 'Insufficient stock to reserve');
    }

    inventory.stock -= quantity;
    inventory.reserved += quantity;
    await inventory.save(session ? { session } : {});
    let out = Inventory.findById(inventory._id).populate(PRODUCT_PATH);
    if (session) out = out.session(session);
    return out;
  });
}

async function markSold(productId, quantity) {
  return withTransaction(async (session) => {
    let q = Inventory.findOne({ product: productId });
    if (session) q = q.session(session);
    const inventory = await q;

    if (!inventory) {
      throw new AppError(404, 'Inventory not found for product');
    }

    if (inventory.reserved < quantity) {
      throw new AppError(400, 'Insufficient reserved quantity');
    }

    inventory.reserved -= quantity;
    inventory.soldCount += quantity;
    await inventory.save(session ? { session } : {});
    let out = Inventory.findById(inventory._id).populate(PRODUCT_PATH);
    if (session) out = out.session(session);
    return out;
  });
}

module.exports = {
  findAllInventories,
  findInventoryById,
  addStock,
  removeStock,
  reserveStock,
  markSold,
};
