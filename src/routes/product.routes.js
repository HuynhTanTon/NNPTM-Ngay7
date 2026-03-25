const express = require('express');
const { body } = require('express-validator');
const productController = require('../controllers/product.controller');
const { handleValidationErrors } = require('../middlewares/validate');

const router = express.Router();

router.post(
  '/',
  [
    body('name').trim().notEmpty().withMessage('name is required').isLength({ max: 500 }),
    handleValidationErrors,
  ],
  productController.create
);

module.exports = router;
