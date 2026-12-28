const express = require("express");
const cors = require("cors");
require("dotenv").config();

const pool = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const videoRoutes = require("./routes/videoRoutes");
const analysisRoutes = require("./routes/analysisRoutes");
const verifyToken = require("./middleware/authMiddleware");

const app = express();

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("NexTraff AI Backend is Running!");
});

// Database connection test
app.get("/api/health", async (req, res) => {
    try {
        const result = await pool.query("SELECT NOW()");

        res.json({
            status: "success",
            message: "Backend and Database Connected!",
            database_time: result.rows[0].now
        });
    } catch (error) {
        console.error("Database error:", error);
        res.status(500).json({
            status: "error",
            message: "Database connection failed"
        });
    }
});

// Authentication routes
app.use("/api/auth", authRoutes);

// Video routes
app.use("/api/videos", videoRoutes);

// Analysis routes
app.use("/api/analysis", analysisRoutes);

// Protected Profile route
app.get("/api/profile", verifyToken, (req, res) => {
    res.json({
        message: "Access granted! You are authenticated.",
        user: req.user
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        message: "API route not found"
    });
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`NexTraff AI Server running on port ${PORT}`);
});