import User from "../models/user.model.js";
import jwt from "jsonwebtoken";

// GET all users (protected)
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({});
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Signin user
export const signinUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !user.authenticate(password)) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Generate JWT
    const token = jwt.sign(
      { id: user._id, name: user.name, email: user.email },
      process.env.JWT_SECRET || "secret123",
      { expiresIn: "1h" }
    );

    res.json({ message: "Signin successful", token, user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Signout user (optional placeholder)
export const signoutUser = async (req, res) => {
  // For JWT, signout is usually handled client-side (delete token)
  res.json({ message: "Signout successful" });
};
