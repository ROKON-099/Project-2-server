import { ObjectId } from "mongodb";
import { getDB } from "../config/db.js";

const vehicles = getDB().collection("vehicles");

export const addVehicle = async (req, res) => {
  const vehicle = {
    ...req.body,
    ownerEmail: req.user.email,
    availability: "available",
    createdAt: new Date(),
  };
  const result = await vehicles.insertOne(vehicle);
  res.send(result);
};

export const getVehicles = async (req, res) => {
  const result = await vehicles.find().toArray();
  res.send(result);
};

export const getMyVehicles = async (req, res) => {
  const result = await vehicles
    .find({ ownerEmail: req.user.email })
    .toArray();
  res.send(result);
};

export const updateVehicle = async (req, res) => {
  const { id } = req.params;
  const result = await vehicles.updateOne(
    { _id: new ObjectId(id), ownerEmail: req.user.email },
    { $set: req.body }
  );
  res.send(result);
};

export const deleteVehicle = async (req, res) => {
  const { id } = req.params;
  const result = await vehicles.deleteOne({
    _id: new ObjectId(id),
    ownerEmail: req.user.email,
  });
  res.send(result);
};
