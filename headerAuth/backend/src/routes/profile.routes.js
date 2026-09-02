const express = require("express");
const {
  getProfile,
  updateProfile,
} = require("../controllers/profile.controller");
const { authenticateToken } = require("../middleware/auth.middleware");

const router = express.Router();

router.use(authenticateToken);

router.get("/", getProfile);
router.patch("/", updateProfile);

module.exports = router;
