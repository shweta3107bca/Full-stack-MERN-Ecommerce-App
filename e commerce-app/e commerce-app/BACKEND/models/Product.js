const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add a product name'],
        trim: true,
        maxlength: [120, 'Product name cannot exceed 120 characters']
    },
    description: {
        type: String,
        required: [true, 'Please add a product description'],
        maxlength: [3000, 'Description cannot exceed 3000 characters']
    },
    price: {
        type: Number,
        required: [true, 'Please add a product price'],
    },
    images: [
        {
            public_id: {
                type: String,
                required: true
            },
            url: {
                type: String,
                required: true
            }
        }
    ],
    category: {
        type: String,
        required: [true, 'Please select a category for this product'],
        enum: {
            values: [
                'Electronics',
                'Laptops',
                'Accessories',
                'Headphones',
                'Fashion/Clothes',
                'Shoes',
                'Home/Appliances',
                'Fitness/Sports'
            ],
            message: 'Please select a valid category'
        }
    },
    stock: {
        type: Number,
        required: [true, 'Please add product stock count'],
        default: 0
    },
    ratings: {
        type: Number,
        default: 0
    },
    numOfReviews: {
        type: Number,
        default: 0
    },
    reviews: [
        {
            user: {
                type: mongoose.Schema.ObjectId,
                ref: 'User',
                required: true
            },
            name: {
                type: String,
                required: true
            },
            rating: {
                type: Number,
                required: true
            },
            comment: {
            type: String,
            required: true
            }
        }
    ],
    createdAt: {
        type: Date,
        default: Date.now 
    }
});

// Search functionality optimize karne ke liye indexing setup
ProductSchema.index({ name: 'text', description: 'text' });

module.exports = mongoose.models.Product || mongoose.model('Product', ProductSchema);
