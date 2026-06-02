const Product = require('../models/product');

// @desc Create new product
// @route POST /api/v1/product/new
// @access Private/Admin
exports.newProduct = async (req, res) => {
    try {
        // Request body se data fetch kark MongoDB mein save kiya
        const product = await Product.create(req.body);

        res.status(201).json({
            success: true,
            message: "Product created successfully",
            product
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

// @desc Get all products catalog
// @route GET /api/v1/products
// @access Public
exports.getProducts = async (req, res) => {
    try {
        // Database se saare products retrieve kiye
        const products = await Product.find();

        res.status(200).json({
            success: true,
            count: products.length,
            products 
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message 
        });
    }
};
