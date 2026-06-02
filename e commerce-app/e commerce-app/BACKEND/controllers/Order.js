const Order = require("../models/Order");
const Product = require("../models/Product");

// 1. CREATE NEW ORDER (Naya Order Place Karne Ke Liye)
exports.createNewOrder = async (req, res) => {
    try {
        const {
            orderItems,
            shippingAddress,
            paymentInfo,
            taxPrice,
            shippingPrice,
            totalPrice
        } = req.body;

        // Validation Agar cart khali hai toh aage mat badho 
        if (!orderItems || orderItems.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please add items to your cart first"
            });
        }

        // Database mein order entry save karna
        const order = await Order.create({
            orderItems,
            shippingAddress,
            paymentInfo,
            itemsPrice,
            taxPrice,
            shippingPrice,
            totalPrice,
            paidAt: Date.now(),
            user: req.user._id // Yeh ID automatic auth middleware se set hogi
        });
        

        // Industry Standard Logic: Order hote hi inventory/stock automatically minus hona chahiye
        for (const item of orderItems){
            const product = await Product.findById(item.product);
            if (product) {
                product.stock -= item.quantity;
                await product.save({ validateBeforeSave: false });
            }
        }

        return res.status(201).json({
            success: true,
            message: "order placed successfully!",
            order
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Server Error while creating order",
            error: error.message
        });
    }
};

// 2. GET LOGGED-IN USER ORDERS (User ko uski saari purani orders dhikane ke liye)
exports.getMyOrders = async (req, res) => {
    try {
        // Sirf usi logged-in user ki orders find karna
        const orders = await order.find({ user: req.user._id });

        return res.status(200).json({
            success: true,
            count: orders.length,
            orders 
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Server Error while fetching your orders",
            error: error.message 
        });
    }
};

// 3. UPDATE ORDER STATUS (Admin Role - Status: Processing -> Shipped -> Delivered)
exports.updateOrderStatus = async (req, res) => {
    try {
        const { orderStatus } = req.body;
        const order = await Order.findById(req.params.id);

        if ( !order ) {
            return res.status(404).jsonI({
                success: false,
                messgae: "Order not found with this ID"
            });
        }

        // Security Check: Agar order pehle hi deliver ho chuka hai to change mat karne do
        if (order.orderStatus === "Delivered") {
            return res.status(400).json({
                success: false,
                message: "This order is already delivered" 
            });
        }

        // Status update logic
        order.orderStatus = orderStatus;

        if (orderStatus === "Delivered") {
            order.deliveredAt = Date.now();
        }

        await order.save();

        return res.status(200).json({
            success: true,
            message: 'Order status successfully updated to ${orderStatus}',
            order 
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Server Error while updating order status",
            error: error.message 
        });
    }
};
