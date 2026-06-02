const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDatabase = require('./config/db');

dotenv.config({ path: "./.env"});

const app = express();

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));
app.use(express.json());

connectDatabase();



// -----------------------------


app.get('api/v1',(req, res) => {
    res.status(200).json({
        success: true,
        message: "Enterprise E-commerce Backend API is running successfully."
    });
});

// 1. Routers ko import kijiye
const authRoutes = require('./routes/User');
const productRoutes = require('./routes/Product');
const orderRoutes = require("./routes/Order");

// 2. Middlewares ki tarah mount kijiye
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1", productRoutes);
app.use("/api/v1", orderRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT,() => {
    console.log(`[LIVE] server is securely running on port ${PORT}...`);
});
