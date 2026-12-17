
const express = require("express");
const router = express.Router();

const ForumPost = require("../models/ForumPost");
const authMiddleware = require("../middleware/authMiddleware");

// GET ALL COMMUNITY POSTS
router.get("/", async (req, res) => {
  try {
    const posts = await ForumPost.find({ isHidden: false })
      .sort({ createdAt: -1 })
      .limit(100);

    res.status(200).json({
      success: true,
      data: posts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch forum posts."
    });
  }
});

// CREATE A NEW POST
router.post("/", async (req, res) => {
  try {
    const { authorName, message, category, isAnonymous } = req.body;

    const allowedCategories = [
      "Safety",
      "Education",
      "Career",
      "Health",
      "Women's Rights",
      "Other"
    ];

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter your message."
      });
    }

    if (!category || !allowedCategories.includes(category)) {
      return res.status(400).json({
        success: false,
        message: "Please select a valid category."
      });
    }

    if (message.trim().length > 2000) {
      return res.status(400).json({
        success: false,
        message: "Message cannot exceed 2000 characters."
      });
    }

    const anonymous = isAnonymous === true;

    const post = await ForumPost.create({
      authorName: anonymous
        ? "Anonymous"
        : (typeof authorName === "string" && authorName.trim()
            ? authorName.trim().slice(0, 50)
            : "Community Member"),
      message: message.trim(),
      category,
      isAnonymous: anonymous
    });

    res.status(201).json({
      success: true,
      message: "Your post was published successfully.",
      data: post
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to create forum post."
    });
  }
});

// REPORT A POST
router.post("/:id/report", async (req, res) => {
  try {
    const post = await ForumPost.findById(req.params.id);

    if (!post || post.isHidden) {
      return res.status(404).json({
        success: false,
        message: "Post not found."
      });
    }

    post.reports += 1;
    await post.save();

    res.status(200).json({
      success: true,
      message: "Post reported successfully. Thank you."
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid post ID."
    });
  }
});

// ADMIN: HIDE A REPORTED POST
router.patch("/:id/hide", authMiddleware, async (req, res) => {
  try {
    const post = await ForumPost.findByIdAndUpdate(
      req.params.id,
      { isHidden: true },
      { new: true }
    );

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found."
      });
    }

    res.status(200).json({
      success: true,
      message: "Post hidden successfully."
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Unable to hide post."
    });
  }
});

module.exports = router;
