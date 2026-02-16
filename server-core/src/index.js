const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error("MongoDB Error:", err));

app.get("/", (req, res) => {
  res.send("Prime Auth Dashboard API Running");
});

const PORT = process.env.PORT || 7421;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
const taskRoutes = require("./routes/taskRoutes");
app.use("/api/tasks", taskRoutes);

const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

const profileRoutes = require("./routes/profileRoutes");
app.use("/api/profile", profileRoutes);
