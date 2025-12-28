import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import { connectDB } from "./config/db.js";
import vehicleRoutes from "./routes/vehicle.routes.js";
import bookingRoutes from "./routes/booking.routes.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/vehicles", vehicleRoutes);
app.use("/bookings", bookingRoutes);

app.get("/", (req, res) => {
  res.send("🚗 Vehicle Booking Server is Running");
});

/* ================= START SERVER ================= */
const startServer = async () => {
  try {
    await connectDB();

    app.listen(port, () => {
      console.log(`🚀 Server running on http://localhost:${port}`);
    });
  } catch (error) {
    console.error("Server failed to start:", error);
  }
};

startServer();
