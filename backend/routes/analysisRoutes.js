const express = require("express");
const router = express.Router();

const {
    saveAnalysisResult,
    getAnalysisHistory
} = require("../controllers/analysisController");

const verifyToken = require("../middleware/authMiddleware");

router.post("/save", verifyToken, saveAnalysisResult);

router.get("/history", verifyToken, getAnalysisHistory);

module.exports = router;