const express = require("express");
const router = express.Router();

const { uploadVideo } = require("../controllers/videoController");
const verifyToken = require("../middleware/authMiddleware");

// Save video information (Protected API)
router.post("/upload", verifyToken, uploadVideo);

module.exports = router;