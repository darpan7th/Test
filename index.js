// server.js
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config(); // Load .env variables
const app = express();
const PORT = process.env.PORT || 5000;

// MongoDB URI (replace with your own Atlas/local connection string)
const MONGO_URI = process.env.MONGO_URI

// Connect to MongoDB
async function connectDB() {
    try {
        await mongoose.connect(MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log("✅ MongoDB connected successfully!");
    } catch (error) {
        console.error("❌ MongoDB connection error:", error.message);
        process.exit(1);
    }
}
connectDB();

// Health check endpoint
app.get("/healthcheck", async (req, res) => {
    const state = mongoose.connection.readyState;
    // 0 = disconnected, 1 = connected, 2 = connecting, 3 = disconnecting
    let status = "Unknown";
    if (state === 1) status = "Connected";
    else if (state === 2) status = "Connecting";
    else if (state === 3) status = "Disconnecting";
    else status = "Disconnected";

    res.json({
        mongodb: status,
        uptime: process.uptime(),
        message: "OK",
        timestamp: new Date(),
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
