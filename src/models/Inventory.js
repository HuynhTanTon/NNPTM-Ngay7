const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
      unique: true,
    },
    stock: {
      type: Number,
      default: 0,
      min: [0, 'stock cannot be negative'],
    },
    reserved: {
      type: Number,
      default: 0,
      min: [0, 'reserved cannot be negative'],
    },
    soldCount: {
      type: Number,
      default: 0,
      min: [0, 'soldCount cannot be negative'],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Inventory', inventorySchema);
