import express from "express";
import verifyToken from "../middleware/verifyToken.js";
import {
  createBooking,
  getMyBookings,
} from "../controllers/booking.controller.js";

const router = express.Router();

router.post("/", verifyToken, createBooking);
router.get("/my", verifyToken, getMyBookings);

export default router;
