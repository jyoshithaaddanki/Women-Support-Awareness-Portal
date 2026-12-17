
const express = require("express");
const router = express.Router();

const awarenessData = [
  {
    title: "Women's Rights",
    description: "Information about women's legal rights and equality."
  },
  {
    title: "Women Safety",
    description: "Safety awareness and protection information."
  },
  {
    title: "Government Schemes",
    description: "Information about government welfare schemes for women."
  }
];

router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Awareness information fetched successfully",
    data: awarenessData
  });
});

module.exports = router;
