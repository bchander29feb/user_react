// src/routes/auth.routes.ts
import express from "express";
import {
  register,
  login,
  getMe,
  updateUser,
  deleteUser,
} from "../controllers/auth.controller";
import { protect } from "../middleware/auth.middleware";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", protect, getMe);
router.put("/update", protect, updateUser);
router.patch("/update", protect, updateUser);
router.delete("/delete", protect, deleteUser);

export default router;
