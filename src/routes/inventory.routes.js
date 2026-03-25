const express = require('express');
const { body, param } = require('express-validator');
const inventoryController = require('../controllers/inventory.controller');
const { handleValidationErrors } = require('../middlewares/validate');

const router = express.Router();

const productQuantityBody = [
  body('product').isMongoId().withMessage('product must be a valid Mongo ObjectId'),
  body('quantity').isInt({ min: 1 }).withMessage('quantity must be a positive integer'),
  handleValidationErrors,
];

router.get('/', inventoryController.getAll);

router.get(
  '/:id',
  [param('id').isMongoId().withMessage('id must be a valid Mongo ObjectId'), handleValidationErrors],
  inventoryController.getById
);

router.post('/add-stock', productQuantityBody, inventoryController.addStock);
router.post('/remove-stock', productQuantityBody, inventoryController.removeStock);
router.post('/reserve', productQuantityBody, inventoryController.reserve);
router.post('/sold', productQuantityBody, inventoryController.sold);

module.exports = router;
