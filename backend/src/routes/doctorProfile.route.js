import express from "express";
import { getDoctorTimeTable, getMyProfile, setupProfile } from "../controller/doctorProfule.controller.js";
import { protect } from "../middleware/authMiddleware.js";


const router = express.Router();

// Protected routes for logged-in doctor
router.post("/setup", protect, setupProfile);
router.put("/update", protect, setupProfile);
router.get("/profile", protect, getMyProfile);
router.get("/timetable", getDoctorTimeTable);


export default router;
