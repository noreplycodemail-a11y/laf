import express from "express";
import adminAuth from "../middlewares/adminAuth.js";
import { getRegistrationDashboard } from "../controllers/registrationDashboard.controller.js";

const router = express.Router();

router.get("/", adminAuth, getRegistrationDashboard);

export default router;
