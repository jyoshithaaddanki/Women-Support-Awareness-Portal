
const mongoose = require("mongoose");

const forumPostSchema = new mongoose.Schema(
  {
    authorName: {
      type: String,
      trim: true,
      maxlength: 50,
      default: "Community Member"
    },

    message: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2000
    },

    category: {
      type: String,
      required: true,
      enum: [
        "Safety",
        "Education",
        "Career",
        "Health",
        "Women's Rights",
        "Other"
      ]
    },

    isAnonymous: {
      type: Boolean,
      default: false
    },

    reports: {
      type: Number,
      default: 0
    },

    isHidden: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("ForumPost", forumPostSchema);
