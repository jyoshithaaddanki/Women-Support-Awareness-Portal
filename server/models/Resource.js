
const mongoose = require("mongoose");

const resourceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true
    },

    category: {
      type: String,
      required: true,
      enum: [
        "Womens Rights",
        "Government Schemes",
        "Emergency Helplines",
        "Support Organizations"
      ]
    },

    contact: {
      type: String,
      default: ""
    },

    website: {
      type: String,
      default: ""
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Resource", resourceSchema);
