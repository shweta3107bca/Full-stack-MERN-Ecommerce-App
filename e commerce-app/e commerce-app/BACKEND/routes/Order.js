const express = require("express");
const router = express.Router();

// Jo function tumne controller/Order.js me exports kiye hain, unhe yahan import kiya
const {
    createNewOrder,
    getMyOrders,
    updateOrderStatus
} = require("../controllers/Order");

// NOTE: Agar tumne middlewares folder me login check karne ke liye koi auth middleware banaya hai (jaise isAuthenticatedUser ya checkAuth),
// toh use yahan route ke beech me pass karna hoga. Abhi ke liye hum direct endpoint set up kar rahe hain:

// 1. Naya order place karne ka route -> POST request to /api/v1/order/new
router.route("/order/new").post(createNewOrder);

// 2. Logged-in user ki saari orders dekhne ka route -> GET request to /api/v1/orders/me
router.route("/orders/me").get(getMyOrders);

// 3. Admin ke liye kisi specific order ka status update karne ka route -> PUT request to /api/v1/admin/order/:id
router.route("/admin/order/:id").put(updateOrderStatus);

module.exports = router;
