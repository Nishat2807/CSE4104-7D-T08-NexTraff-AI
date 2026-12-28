const pool = require("../config/db");

// Upload Video Information
const uploadVideo = async (req, res) => {
    try {
        const { file_name, file_path } = req.body;

        if (!file_name) {
            return res.status(400).json({
                message: "Video file name is required"
            });
        }

        const user_id = req.user.id;

        const result = await pool.query(
            `INSERT INTO videos (user_id, file_name, file_path)
             VALUES ($1, $2, $3)
             RETURNING *`,
            [user_id, file_name, file_path || null]
        );

        res.status(201).json({
            message: "Video information saved successfully",
            video: result.rows[0]
        });

    } catch (error) {
        console.error("Video upload error:", error);

        res.status(500).json({
            message: "Server error while saving video"
        });
    }
};

module.exports = { uploadVideo };