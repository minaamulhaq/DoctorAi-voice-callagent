import jwt from "jsonwebtoken";
import doctorAuthModel from "../models/doctorAuth.model.js";

export const protect = async (req, res, next) => {
    try {

        // 1️⃣ Get token from cookie
        const token = req.cookies.AccessToken;

        if (!token) {
            return res.status(201).json({
                success: false,
                message: "Not authorized, no token"
            });
        }

        // 2️⃣ Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // 3️⃣ Find doctor
        const doctor = await doctorAuthModel.findById(decoded.id).select("-password -refreshToken");

        if (!doctor) {
            return res.status(401).json({
                success: false,
                message: "Doctor not found"
            });
        }

        // 4️⃣ Attach doctor to request
        req.doctor = doctor;

        next();

    } catch (error) {

        if (error.name === "TokenExpiredError") {
            return res.status(401).json({
                success: false,
                message: "Access token expired"
            });
        }

        return res.status(401).json({
            success: false,
            message: "Invalid token"
        });
    }
};
