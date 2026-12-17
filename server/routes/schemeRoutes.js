
const express = require("express");
const router = express.Router();

const schemes = [
  {
    name: "Beti Bachao Beti Padhao",
    description: "Promotes education and protection of girl children.",
    category: "Education and Safety"
  },
  {
    name: "Sukanya Samriddhi Yojana",
    description: "A savings scheme for the future of girl children.",
    category: "Financial Support"
  },
  {
    name: "Pradhan Mantri Matru Vandana Yojana",
    description: "Provides maternity benefit support to eligible women.",
    category: "Maternity Support"
  }
];

router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Government schemes fetched successfully",
    data: schemes
  });
});

module.exports = router;
