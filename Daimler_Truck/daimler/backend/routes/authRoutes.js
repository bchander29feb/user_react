import express from "express";
import {
  registerUser,
  loginUser,
  getMe,
  updateUser,
  deleteUser,
} from "../controllers/authController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

/* ================= AUTH ROUTES ================= */
router.post("/register", registerUser);
router.post("/login", loginUser);

/* ================= PROFILE ROUTES ================= */
router.get("/me", protect, getMe);
router.patch("/me", protect, updateUser);

/* ================= USER ACTION (SELF DELETE) ================= */
// logged-in user can delete own account
router.delete("/me", protect, deleteUser);

export default router;
