import { getDB } from "../config/db.js";

const bookings = getDB().collection("bookings");

export const createBooking = async (req, res) => {
  const booking = {
    ...req.body,
    userEmail: req.user.email,
    status: "confirmed",
    createdAt: new Date(),
  };
  const result = await bookings.insertOne(booking);
  res.send(result);
};

export const getMyBookings = async (req, res) => {
  const result = await bookings
    .find({ userEmail: req.user.email })
    .toArray();
  res.send(result);
};
