import doctorAuthModel from "../models/doctorAuth.model.js";
import doctorProfileModel from "../models/doctorProfile.model.js";


// CREATE or UPDATE Doctor Profile
export const setupProfile = async (req, res) => {
    try {
        const doctorId = req.doctor._id; // from protect middleware
        const { specialization, experience, availability } = req.body;

        if (!specialization || !experience || !availability) {
            return res.status(400).json({
                success: false,
                message: "Specialization, experience, and availability are required"
            });
        }

        // Check if profile already exists
        let profile = await doctorProfileModel.findOne({ doctorId });

        if (profile) {
            // Update existing profile
            profile.specialization = specialization;
            profile.experience = experience;
            profile.availability = availability;

            await profile.save();

            return res.status(200).json({
                success: true,
                message: "Profile updated successfully",
                data: profile
            });
        }

        // Create new profile
        profile = await doctorProfileModel.create({
            doctorId,
            specialization,
            experience,
            availability
        });

        return res.status(201).json({
            success: true,
            message: "Profile created successfully",
            data: profile
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Error setting up profile"
        });
    }
};


// GET LOGGED-IN DOCTOR PROFILE
export const getMyProfile = async (req, res) => {
    try {
        const doctorId = req.doctor._id; // from protect middleware

        const profile = await doctorProfileModel.findOne({ doctorId })
            .populate("doctorId", "name email phone");

        if (!profile) {
            return res.status(404).json({
                success: false,
                message: "Profile not found",
                data: null
            });
        }

        return res.status(200).json({
            success: true,
            data: profile
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Error fetching profile",
            error: error.message
        });
    }
};





// GET DOCTOR TIMETABLE BY NAME OR EMAIL
export const getDoctorTimeTable = async (req, res) => {
    try {

        let email = "haqsab786@gmail.com";
        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Provide doctor name or email"
            });
        }

        // Find doctor auth first
        let doctor;
        if (email) {
            doctor = await doctorAuthModel.findOne({ email });
        }

        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found"
            });
        }

        // Find doctor profile
        const profile = await doctorProfileModel.findOne({ doctorId: doctor._id });

        if (!profile || !profile.availability || profile.availability.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Doctor timetable not set"
            });
        }

        return res.status(200).json({
            success: true,
            doctor: {
                name: doctor.name,
                email: doctor.email,
                phone: doctor.phone
            },
            timetable: profile.availability
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Error fetching doctor timetable",
            error: error.message
        });
    }
};
