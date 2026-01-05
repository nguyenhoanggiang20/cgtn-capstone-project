import express from "express";
import checkRole from "../middlewares/roleHandler.js";
import { verifyToken } from "../middlewares/tokenHandler.js";
import { ROLE } from "../utils/constant.js";
import {
  getSampleByName,
  getAllSamples,
  createOrUpdateSample,
} from "../controllers/sample.controller.js";
import { ROUTES } from "../utils/routes.js";

const router = express.Router();

// Get sample by name (public)
router.get(ROUTES.SAMPLE_BY_NAME, getSampleByName);

// Get all samples (protected - admin only)
router.get(
  "/",
  verifyToken,
  checkRole([ROLE.OWNER, ROLE.ADMIN, ROLE.MOD]),
  getAllSamples
);

// Create or update sample (protected - admin only)
router.post(
  "/",
  verifyToken,
  checkRole([ROLE.OWNER, ROLE.ADMIN, ROLE.MOD]),
  createOrUpdateSample
);

export default router;

