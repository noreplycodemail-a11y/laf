import express from "express";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import multer from "multer";

import connectDB from "./config/db.js";
import RegistrationPaymentModel from "./models/RegistrationPaymentModel.js";
import architectRoutes from "./routes/architectRoutes.js";
import engineerRoutes from "./routes/engineerRoutes.js";
import exhibitorRoutes from "./routes/exhibitorRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import registrationDashboardRoutes from "./routes/registrationDashboard.routes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import registrationRoutes from "./routes/registration.routes.js";


const app = express();

// Allowed Frontend Origins
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "http://localhost:5175",
  "https://laf-event-dzbp.onrender.com",
  "https://lucknowarchitecturefestival.in/",
  "https://lucknowarchitecturefestival.in",
  "http://lucknowarchitecturefestival.in/",
  "http://lucknowarchitecturefestival.in",
  "https://laf-admin-pannel.onrender.com/",
  "https://admin.lucknowarchitecturefestival.in/",
  "https://admin.lucknowarchitecturefestival.in",
  "http://admin.lucknowarchitecturefestival.in/",
  "http://admin.lucknowarchitecturefestival.in",
  "https://frontend-laf.onrender.com/",
  "https://admin-laf.onrender.com/login",
  "https://admin-laf.onrender.com/",
  "https://admin-laf.onrender.com",
];

// CORS Configuration
app.use(
  cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Middlewares
// Middlewares
app.use(
  express.json({
    verify: (req, res, buf) => {
      // 🔑 Save raw body for Razorpay webhook signature verification
      req.rawBody = buf.toString("utf8");
    },
  })
);
app.use(express.urlencoded({ extended: true }));

// Testing Route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "LAF 3.0 Backend Running Successfully",
  });
});

// Registration Routes
app.use("/api/architects", architectRoutes);
app.use("/api/engineers", engineerRoutes);
app.use("/api/exhibitors", exhibitorRoutes);
app.use("/api/registrations", registrationRoutes);

// Payment Route
app.use("/api/payments", paymentRoutes);

// Contact Route
app.use("/api/contacts", contactRoutes);

// Admin Routes
app.use("/api/admin", adminRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/registration-dashboard", registrationDashboardRoutes);

// Error Handling Middleware
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  if (err.message?.startsWith("Only JPG")) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  console.error(err.message);

  res.status(500).json({
    success: false,
    message: "Something went wrong",
  });
});

// Port
const PORT = process.env.PORT || 5000;

// Start Server
const startServer = async () => {
  try {
    await connectDB();

    try {
      await RegistrationPaymentModel.syncIndexes();
    } catch (idxErr) {
      console.warn("RegistrationPayment index sync warning:", idxErr.message);
    }

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();