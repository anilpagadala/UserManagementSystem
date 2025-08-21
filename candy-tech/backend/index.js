const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const helmet = require("helmet");
const morgan = require("morgan");

dotenv.config();    // Load environment variables from .env file
connectDB();       //Database connection

const app = express();

// security middlewares
app.use(helmet());
app.use(express.json({ limit: "10mb" }));
app.use(morgan(process.env.NODE_ENV === "development" ? "dev" : "combined", {skip: (req, res) => req.url === "/favicon.ico", }));
app.use(
  cors({
    origin: process.env.CLIENT_URL?.split(",") || ["http://localhost:5173", "http://localhost:3000"],
    credentials: true,
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

app.get("/", (req, res) => {
  res.send("API is running...");
});

// Routes
app.use("/api", userRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
