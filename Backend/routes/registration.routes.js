import express from "express";
import upload from "../middlewares/uploadMiddleware.js";
import adminAuth from "../middlewares/adminAuth.js";
import {
  approveApplication,
  createRegistration,
  getAllRegistrationPayments,
  getAllRegistrations,
  getRegistrationById,
  rejectApplication,
  rejectPayment,
  verifyPayment,
} from "../controllers/registration.controller.js";

const router = express.Router();

// Public
router.post(
  "/",
  upload.fields([
    { name: "coa_certificate", maxCount: 1 },
    { name: "payment_receipt", maxCount: 1 },
  ]),
  createRegistration
);

// Admin
router.get("/", adminAuth, getAllRegistrations);
router.get("/payments", adminAuth, getAllRegistrationPayments);
router.get("/:id", adminAuth, getRegistrationById);

// Payment — verify / reject
router.patch("/:id/verify-payment", adminAuth, verifyPayment);
router.patch("/:id/reject-payment", adminAuth, rejectPayment);

// Application — approve / reject
router.patch("/:id/approve", adminAuth, approveApplication);
router.patch("/:id/reject", adminAuth, rejectApplication);

export default router;