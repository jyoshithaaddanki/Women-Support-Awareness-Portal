const express = require("express");
const router = express.Router();

const helplines = [
  {
    name: "Emergency Response",
    number: "112",
    description: "For immediate emergencies in India."
  }
];

router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Helplines fetched successfully",
    data: helplines
  });
});

module.exports = router;