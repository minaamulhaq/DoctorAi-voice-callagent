import express from "express";
import { createDoctor, loginDoctor, logoutDoctor, refreshToken, updatePassword } from "../controller/doctorAuth.controller.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/signup", createDoctor);
router.post("/login", loginDoctor);
router.post("/refresh-token", refreshToken);
router.post("/logout", protect, logoutDoctor);
router.put("/update-password", protect, updatePassword);
router.get("/me", protect, (req, res) => {

    
    // add more fields if needed
    res.status(200).json({
        success: true,
        data: {
            _id: req.doctor._id,
            name: req.doctor.name,
            email: req.doctor.email,
            phone: req.doctor.phone,
        }

    });
});
export default router;
