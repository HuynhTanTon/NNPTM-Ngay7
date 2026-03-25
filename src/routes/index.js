const express = require('express');
const productRoutes = require('./product.routes');
const inventoryRoutes = require('./inventory.routes');

const router = express.Router();

router.use('/products', productRoutes);
router.use('/inventories', inventoryRoutes);

module.exports = router;
