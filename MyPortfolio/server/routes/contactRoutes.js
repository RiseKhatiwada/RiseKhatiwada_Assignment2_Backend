import express from "express";
import {
  getContacts,
  createContact,
  updateContact,
  deleteContact,
  deleteAllContacts,
} from "../controllers/contactController.js";

const router = express.Router();

// GET all contacts
router.get("/", getContacts);

// POST new contact
router.post("/", createContact);

// UPDATE a contact by ID
router.put("/:id", updateContact);

// DELETE a single contact by ID
router.delete("/:id", deleteContact);

// DELETE all contacts
router.delete("/", deleteAllContacts);

export default router;
