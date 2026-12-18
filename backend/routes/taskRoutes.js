const express = require("express");
const router = express.Router();

const Task = require("../models/Task");
const authMiddleware = require("../middleware/authMiddleware");
router.use(authMiddleware);


// GET ALL TASKS API
router.get("/", async (req, res) => {
  try {
    const tasks = await Task.find({
  userId: req.userId
}).sort({ createdAt: -1 });

    res.status(200).json({
      count: tasks.length,
      tasks: tasks
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to retrieve tasks",
      error: error.message
    });
  }
});
// UPDATE TASK API
router.put("/:id", async (req, res) => {
  try {
   const updatedTask = await Task.findOneAndUpdate(
  {
    _id: req.params.id,
    userId: req.userId
  },
  req.body,
  {
    new: true,
    runValidators: true
  }
);

    if (!updatedTask) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    res.status(200).json({
      message: "Task updated successfully",
      task: updatedTask
    });

  } catch (error) {
    res.status(400).json({
      message: "Failed to update task",
      error: error.message
    });
  }
});

// DELETE TASK API
router.delete("/:id", async (req, res) => {
  try {
    const deletedTask = await Task.findOneAndDelete({
  _id: req.params.id,
  userId: req.userId
});

    if (!deletedTask) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    res.status(200).json({
      message: "Task deleted successfully",
      task: deletedTask
    });

  } catch (error) {
    res.status(400).json({
      message: "Failed to delete task",
      error: error.message
    });
  }
});

// CREATE TASK API
router.post("/", async (req, res) => {
  try {
    const newTask = new Task({
  ...req.body,
  userId: req.userId
});

    const savedTask = await newTask.save();

    res.status(201).json({
      message: "Task created successfully",
      task: savedTask
    });

  } catch (error) {
    res.status(400).json({
      message: "Failed to create task",
      error: error.message
    });
  }
});

module.exports = router;
