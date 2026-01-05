import express from "express";
import checkRole from "../middlewares/roleHandler.js";
import { verifyToken } from "../middlewares/tokenHandler.js";
import { ROLE } from "../utils/constant.js";
import {
  getAllNews,
  getNewsById,
  createNews,
  updateNews,
  deleteNews,
} from "../controllers/news.controller.js";
import { ROUTES } from "../utils/routes.js";

const router = express.Router();

// Get all news (public)
router.get("/", getAllNews);

// Get news by ID (public)
router.get(ROUTES.NEWS_BY_ID, getNewsById);

// Create news (protected - admin only)
router.post(
  "/",
  verifyToken,
  checkRole([ROLE.OWNER, ROLE.ADMIN, ROLE.MOD]),
  createNews
);

// Update news (protected - admin only)
router.put(
  ROUTES.NEWS_BY_ID,
  verifyToken,
  checkRole([ROLE.OWNER, ROLE.ADMIN, ROLE.MOD]),
  updateNews
);

// Delete news (protected - admin only)
router.delete(
  ROUTES.NEWS_BY_ID,
  verifyToken,
  checkRole([ROLE.OWNER, ROLE.ADMIN, ROLE.MOD]),
  deleteNews
);

export default router;

