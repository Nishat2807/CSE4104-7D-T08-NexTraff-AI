const pool = require("../config/db");

// Save AI Analysis Result
const saveAnalysisResult = async (req, res) => {
    try {
        const {
            video_id,
            total_vehicles,
            cars,
            buses,
            trucks,
            motorcycles,
            congestion_level
        } = req.body;

        if (!video_id || !congestion_level) {
            return res.status(400).json({
                message: "Video ID and congestion level are required"
            });
        }

        const validLevels = ["Low", "Medium", "High"];

        if (!validLevels.includes(congestion_level)) {
            return res.status(400).json({
                message: "Invalid congestion level"
            });
        }

        // Check whether video belongs to the logged-in user
        const video = await pool.query(
            "SELECT id FROM videos WHERE id = $1 AND user_id = $2",
            [video_id, req.user.id]
        );

        if (video.rows.length === 0) {
            return res.status(404).json({
                message: "Video not found"
            });
        }

        const result = await pool.query(
            `INSERT INTO analysis_results
            (video_id, total_vehicles, cars, buses, trucks,
             motorcycles, congestion_level)
            VALUES ($1, $2, $3, $4, $5, $6, $7)
            RETURNING *`,
            [
                video_id,
                total_vehicles || 0,
                cars || 0,
                buses || 0,
                trucks || 0,
                motorcycles || 0,
                congestion_level
            ]
        );

        res.status(201).json({
            message: "Analysis result saved successfully",
            analysis: result.rows[0]
        });

    } catch (error) {
        console.error("Analysis error:", error);

        res.status(500).json({
            message: "Server error while saving analysis result"
        });
    }
};

// Get Analysis History
const getAnalysisHistory = async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT 
                ar.*,
                v.file_name
             FROM analysis_results ar
             JOIN videos v ON ar.video_id = v.id
             WHERE v.user_id = $1
             ORDER BY ar.analysis_date DESC`,
            [req.user.id]
        );

        res.json({
            message: "Analysis history retrieved successfully",
            history: result.rows
        });

    } catch (error) {
        console.error("History error:", error);

        res.status(500).json({
            message: "Server error while retrieving analysis history"
        });
    }
};

module.exports = {
    saveAnalysisResult,
    getAnalysisHistory
};