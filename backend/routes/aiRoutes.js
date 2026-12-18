
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const { generateTaskSteps } = require("../services/aiService");

router.use(authMiddleware);

// AI TASK BREAKDOWN API
router.post("/breakdown", (req, res) => {
  try {
    const { title } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        message: "Task title is required"
      });
    }

    const steps = generateTaskSteps(title.trim());

    res.status(200).json({
      message: "Task breakdown generated successfully",
      title,
      steps
    });

  } catch (error) {
    res.status(500).json({
      message: "AI task breakdown failed"
    });
  }
});

module.exports = router;
