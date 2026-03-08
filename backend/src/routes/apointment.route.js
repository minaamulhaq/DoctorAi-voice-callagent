import express from "express";


import { bookApointment, cancelAppointment, getAppointmentsByPatientEmail, getAppointmentsForDoctor } from "../controller/appointment.controller.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// 🔒 Protected route
router.get("/patient", getAppointmentsByPatientEmail);
router.post("/book", bookApointment);
router.put("/cancel", cancelAppointment);
router.get("/all", protect, getAppointmentsForDoctor);

export default router;
