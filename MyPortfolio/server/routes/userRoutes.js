import express from "express";
import { getAllUsers, signinUser, signoutUser } from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Protected route: GET all users
router.get("/", protect, getAllUsers); // Only accessible to authenticated users

// Signin and signout routes
router.post("/signin", signinUser);
router.post("/signout", signoutUser);

export default router;
