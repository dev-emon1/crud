const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const taskRoutes = require("./routes/taskRoutes");
const connectDB = require("./configs/db");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/tasks", taskRoutes);

// Start Server
const PORT = process.env.PORT || 8000;

connectDB()
  .then(() => {
    console.log("✅ MongoDB Connected");
    app.listen(PORT, () => console.log(`😎 Server running on port ${PORT}`));
  })
  .catch((err) => console.error("❌ MongoDB connection error:", err));
