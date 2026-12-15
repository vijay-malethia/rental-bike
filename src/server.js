import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import connectDb from "./config/database.js";
import authRoute from "./routes/auth.route.js";
import userRoute from "./routes/user.route.js";
import bikeRoute from "./routes/bike.route.js";
// Load env
dotenv.config();

// Init Express
const app = express();

// Global Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(
  express.urlencoded({
    extended: true,
  }),
);

// Http logger
app.use(morgan("dev"));

// Auth
app.use("/api/auth", authRoute);

// User
app.use("/api/users", userRoute);

// Bike
app.use("/api/bikes", bikeRoute);

// Server Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Bike Rental API is running",
    enviroment: process.env.NODE_ENV,
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

const startServer = async () => {
  try {
    await connectDb();
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log("Server Started");
    });
  } catch (error) {
    console.log(`Application Start failed ${error.message}`);
    process.exit(1);
  }
};

startServer();
