
const express = require("express");
const Resource = require("../models/Resource");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// GET - View all resources
router.get("/", async (req, res) => {
  try {
    const resources = await Resource.find();
    res.json(resources);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET - View resources by category
router.get("/category/:category", async (req, res) => {
  try {
    const resources = await Resource.find({
      category: req.params.category
    });

    res.json(resources);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST - Add resource (Admin only)
router.post("/", authMiddleware, async (req, res) => {
  try {
    const resource = await Resource.create(req.body);

    res.status(201).json({
      message: "Resource added successfully",
      resource
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT - Update resource (Admin only)
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const resource = await Resource.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!resource) {
      return res.status(404).json({
        message: "Resource not found"
      });
    }

    res.json({
      message: "Resource updated successfully",
      resource
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE - Delete resource (Admin only)
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const resource = await Resource.findByIdAndDelete(
      req.params.id
    );

    if (!resource) {
      return res.status(404).json({
        message: "Resource not found"
      });
    }

    res.json({
      message: "Resource deleted successfully"
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
