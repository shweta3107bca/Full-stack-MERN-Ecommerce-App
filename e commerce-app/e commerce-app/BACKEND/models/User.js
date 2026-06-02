const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'please add a name'],
        trim: true,
        maxlength: [50, 'Name cannot be more than 50 chaaracters']
    },
    email: {
        type: String,
        required: [true, 'please add an email'],
        unique: true,
        match: [
            /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
            'please add a valid email'
        ],
        index: true // Fast searching in database
    },
    password: {
        type: String,
        required: [true, 'please add a password'],
        minlength: [6, 'password must be at least 6 character'],
        select: false // Automatically hide password in API responses
    },
    role: {
        type: String,
        enum: ['customer', 'admin', 'manager'],
        default: 'customer'
    }
}, {
    timestamps: true
});

// Securely hash password before saving to database
UserSchema.pre('save', async function(next) {
    if (!this.isModified('password')) {
        next();
    }
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

// Generate JSON Web Token (JWT) for login session
UserSchema.methods.getSignedJwtToken = function() {
    return jwt.sign(
        { id: this._id, role: this.role },
        process.env.JWT_SECRET,
        { expiresIn: '30d' }
    );
},

// Match user entered password with hashed password in database
UserSchema.methods.matchPassword = async function(enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', UserSchema);

