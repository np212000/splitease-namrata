
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const groupRoutes = require("./routes/groupRoutes");

const app = express();

// Allow the deployed frontend and local development frontend.
const allowedOrigins = [
  process.env.CLIENT_URL,
  "http://localhost:5173",
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests without an Origin header, such as REST Client.
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
  })
);

app.use(express.json());

// Backend health check for Render.
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "SplitEasy API is healthy!",
  });
});

// Root endpoint.
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "SplitEasy API is running!",
  });
});

// Authentication routes.
app.use("/api/auth", authRoutes);

// Group and nested expense routes.
app.use("/api/groups", groupRoutes);

const startServer = async () => {
  try {
    await connectDB();

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is missing from environment variables.");
    }

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
