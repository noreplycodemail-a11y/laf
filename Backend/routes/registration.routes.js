import express from "express";
import upload from "../middlewares/uploadMiddleware.js";
import {
  approveApplication,
  createRegistration,
  getAllRegistrations,
  getRegistrationById,
  rejectApplication,
  rejectPayment,
  verifyPayment,
} from "../controllers/registration.controller.js";


// import { protect, adminOnly } from "../middleware/auth.js";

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
router.get("/", /* protect, adminOnly, */ getAllRegistrations);
router.get("/:id", /* protect, adminOnly, */ getRegistrationById);

// Payment — verify / reject
router.patch("/:id/verify-payment", /* protect, adminOnly, */ verifyPayment);
router.patch("/:id/reject-payment", /* protect, adminOnly, */ rejectPayment);

// Application — approve / reject
router.patch("/:id/approve", /* protect, adminOnly, */ approveApplication);
router.patch("/:id/reject", /* protect, adminOnly, */ rejectApplication);

export default router;