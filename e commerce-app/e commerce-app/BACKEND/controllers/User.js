const User = require('../models/User');

// @desc  Register a new user
// @route POST /api/v1/auth/register
exports.registerUser = async (requestAnimationFrame, res) => {
    try {
        const { name, email, password, role } = requestAnimationFrame.body;

        // 1. Check if email already exists
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ success: false, message: 'Email already registered'});
        }

        // 2. Create User (Password hashing automatically model hook se hogi)
        const user = await User.create({ name, email, password, role });

        // 3. Generate JWT Token (Aapke model ka custom method)
        const token = user.getSignedJwtToken();

        res.status(201).json({
            success: true,
            token,
            user: { id: user._id, name: user.name, email: user.email, role: user.role }
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// @desc Login user & return JWT token
// @route POST /api/v1/auth/login
exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Input validation
        if ( !email || !password) {
            return res.status(400).json({ success: false, message: 'please provide email and password' });
        }

        // 2. Find user & select password explicitly
        const user = await User.findOne({ email }).select('+password');
        if (!user) {
            return res.status(401).json({ success: false, message: 'Invalid credential' });
        }

        // 3. Match password ( Aapke model ka custom method)
        const isMatch = await user.matchPassword(password);
        if (!isMatch) {
            return res.status(401).json({ success: false, message: 'Invalid credentials'});
        }

        // 4. Send token
        const token = user.getSignedJwtToken();
        return res.status(200).json({ success: true, token });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
}
