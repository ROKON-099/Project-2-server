import express from "express";
import verifyToken from "../middleware/verifyToken.js";
import {
  addVehicle,
  getVehicles,
  getMyVehicles,
  updateVehicle,
  deleteVehicle,
} from "../controllers/vehicle.controller.js";

const router = express.Router();

router.get("/", getVehicles);
router.get("/my", verifyToken, getMyVehicles);
router.post("/", verifyToken, addVehicle);
router.put("/:id", verifyToken, updateVehicle);
router.delete("/:id", verifyToken, deleteVehicle);

export default router;
