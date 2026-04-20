const express = require('express');
const router = express.Router();
const productController = require('../controller/productController');
const { createProductValidator } = require('../validator/productValidator');

router.post('/add', createProductValidator, productController.createProduct)
router.get('/get', productController.getAllProducts);
router.get('/get/:id', productController.getProductById)
router.put('/update/:id', productController.updateProduct)
router.delete('/delete/:id', productController.deleteProduct)

module.exports = router;