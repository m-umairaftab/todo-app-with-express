const express = require("express");
const router = express.Router();
const {
  register,
  login,
  getProfile,
} = require("../controllers/authController");
const protect = require("../middleware/authMiddleWare");
const validate = require("../middleware/validate");

const {
  registerSchema,
  loginSchema,
} = require("../validations/authValidations");

router.post("/signup", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);
router.get("/profile", protect, getProfile);

module.exports = router;
