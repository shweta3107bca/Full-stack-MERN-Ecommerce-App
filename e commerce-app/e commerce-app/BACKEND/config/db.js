const mongoose = require('mongoose');

const connectDatabase = async () => {
    console.log("Mera Mongo URI hai:", process.env.MONGO_URI);
    try {
        const connectionInstance = await mongoose.connect(process.env.MONGO_URI);
        console.log(`[SUCCESS] mongodb is connected! Host: ${connectionInstance.connection.host}`);
    } catch (error) {
        console.error("Database offline hai par server chalta rahega.");
        // Server band nhi hoga
    }
};
module.exports = connectDatabase;

