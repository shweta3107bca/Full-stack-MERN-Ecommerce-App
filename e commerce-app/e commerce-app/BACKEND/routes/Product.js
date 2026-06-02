const express = require('express');
const router = express.Router();

// Product controllers import kiye
const { getProducts, newProduct } = require("../controllers/Product");

// 1. Public Route: koi bhi products catalog get kar sakta hai
router.get('/products', getProducts);

// 2. Private/Admin Route: Naya product catalog entry add karne ke liye
router.post('/admin/product/new', newProduct);

module.exports = router;
