const express = require("express");
const Controller = require("../controllers/controller");
const AuthController = require("../controllers/authController");

const router = express.Router();

// Halaman utama & kategori
router.get("/", Controller.home);

// Auth
router.get("/login", AuthController.loginForm);
router.post("/login", AuthController.loginPost);
router.get("/register", AuthController.registerForm);
router.post("/register",AuthController.registerPost);
router.get("/logout", AuthController.logout);

// router.get("/login", Controller.loginForm);
// router.post("/login", Controller.loginPost);
// router.get("/register", Controller.registerForm);
// router.post("/register",Controller.registerPost);
// router.get("/logout", Controller.logout);

module.exports = router;
