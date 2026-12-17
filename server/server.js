
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const resourceRoutes = require("./routes/resourceRoutes");
const awarenessRoutes = require("./routes/awarenessRoutes");
const schemeRoutes = require("./routes/schemeRoutes");
const helplineRoutes = require("./routes/helplineRoutes");
const forumRoutes = require("./routes/forumRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// EXISTING API ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/resources", resourceRoutes);
app.use("/api/awareness", awarenessRoutes);
app.use("/api/schemes", schemeRoutes);
app.use("/api/helplines", helplineRoutes);

// COMMUNITY FORUM API
app.use("/api/forum", forumRoutes);

app.get("/", (req, res) => {
  res.send("Women Support Awareness Portal API is running!");
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
