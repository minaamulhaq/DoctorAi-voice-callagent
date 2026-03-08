import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import doctorAuthModel from "../models/doctorAuth.model.js";
import { ApiErrorResponse } from "../utils/responce.js";

const generateAccessToken = (doctor) => {
    return jwt.sign(
        { id: doctor._id },
        process.env.JWT_SECRET,
        { expiresIn: "2d" }   // short expiry
    );
};

const generateRefreshToken = (doctor) => {
    return jwt.sign(
        { id: doctor._id },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }    // long expiry
    );
};



const createDoctor = async (req, res) => {
    try {
        const { name, email, phone, password } = req.body;

        if (!name || !email || !phone || !password) {
            return ApiErrorResponse(res, 400, false, 'All fields are required');
        }

        const existingDoctor = await doctorAuthModel.findOne({ email });

        if (existingDoctor) {
            return ApiErrorResponse(res, 400, false, 'Doctor already exists');
        }

        // 1️⃣ Create doctor
        const doctor = await doctorAuthModel.create({
            name,
            email,
            phone,
            password
        });

        // 2️⃣ Generate tokens
        const accessToken = generateAccessToken(doctor);
        const refreshToken = generateRefreshToken(doctor);

        // 3️⃣ Save refresh token in DB
        doctor.refreshToken = refreshToken;
        await doctor.save();

        // 4️⃣ Send cookie
        res.cookie("AccessToken", accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 15 * 60 * 1000
        });

        return res.status(201).json({
            success: true,
            message: "Doctor registered successfully"
        });

    } catch (error) {
        console.error(error);
        return ApiErrorResponse(res, 500, false, 'Error creating doctor');
    }
};

const loginDoctor = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return ApiErrorResponse(res, 400, false, 'Email and password are required');
        }

        const doctor = await doctorAuthModel.findOne({ email });

        if (!doctor) {
            return ApiErrorResponse(res, 404, false, 'Doctor not found');
        }

        const isPasswordValid = await doctor.comparePassword(password);

        if (!isPasswordValid) {
            return ApiErrorResponse(res, 401, false, 'Invalid password');
        }

        // Generate tokens
        const accessToken = generateAccessToken(doctor);
        const refreshToken = generateRefreshToken(doctor);

        // Save new refresh token
        doctor.refreshToken = refreshToken;
        await doctor.save();

        res.cookie("AccessToken", accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 15 * 60 * 1000
        });

        return res.status(200).json({
            success: true,
            message: "Login successful",
            data: {
                name: doctor.name,
                email: doctor.email,
                phone: doctor.phone,
            }
        });

    } catch (error) {
        console.error(error);
        return ApiErrorResponse(res, 500, false, 'Login error');
    }
};


// Refresh Token Endpoint
const refreshToken = async (req, res) => {
    try {
        const { refreshToken } = req.body;

        if (!refreshToken) {
            return res.status(401).json({ success: false, message: "No refresh token provided" });
        }

        // Verify refresh token
        const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);

        const doctor = await doctorAuthModel.findById(decoded.id);

        if (!doctor || doctor.refreshToken !== refreshToken) {
            return res.status(403).json({ success: false, message: "Invalid refresh token" });
        }

        // Generate new access token
        const newAccessToken = generateAccessToken(doctor);

        res.cookie("AccessToken", newAccessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 15 * 60 * 1000
        });

        return res.json({
            success: true,
            accessToken: newAccessToken
        });

    } catch (error) {
        console.error(error);
        return res.status(401).json({ success: false, message: "Invalid or expired refresh token" });
    }
};

const logoutDoctor = async (req, res) => {
    try {
        const doctorId = req.doctor._id;

        await doctorAuthModel.findByIdAndUpdate(doctorId, { refreshToken: "" });

        res.clearCookie("AccessToken");

        return res.json({ success: true, message: "Logged out successfully" });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ success: false, message: "Logout failed" });
    }
};



// PUT /doctor/update-password
const updatePassword = async (req, res) => {
    try {
        const doctorId = req.doctor._id; // from protect middleware
        const { currentPassword, newPassword } = req.body;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({
                success: false,
                message: "Current password and new password are required"
            });
        }

        const doctor = await doctorAuthModel.findById(doctorId);

        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found"
            });
        }

        // 1️⃣ Verify current password
        const isMatch = await doctor.comparePassword(currentPassword);
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Current password is incorrect"
            });
        }

        // 2️⃣ Update new password
        doctor.password = newPassword;

        // 3️⃣ Invalidate old refresh token + generate new
        const newRefreshToken = generateRefreshToken(doctor);
        doctor.refreshToken = newRefreshToken;

        await doctor.save(); // pre-save hook hashes password

        // 4️⃣ Generate new access token
        const newAccessToken = generateAccessToken(doctor);

        // 5️⃣ Send new access token in cookie
        res.cookie("AccessToken", newAccessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 15 * 60 * 1000
        });

        return res.status(200).json({
            success: true,
            message: "Password updated successfully",
            tokens: {
                accessToken: newAccessToken,
                refreshToken: newRefreshToken
            }
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Error updating password"
        });
    }
};


export { createDoctor, loginDoctor, refreshToken, logoutDoctor, updatePassword };