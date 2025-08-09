const express = require('express');
const router = express.Router();
const {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');

// ✅ POST — Create
router.post('/', createProduct);

// ✅ GET — All Products
router.get('/', getAllProducts);

// ✅ GET — Single Product by ID
router.get('/:id', getProductById);


// ✅ PUT — Update Product by ID
router.put('/:id', updateProduct);


// ✅ DELETE — Remove Product by ID
router.delete('/:id', deleteProduct); // add this line



module.exports = router;
