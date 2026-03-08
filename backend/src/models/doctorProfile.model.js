import mongoose from "mongoose";

const doctorProfileSchema = new mongoose.Schema({
    doctorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "DoctorAuth",
        required: true
    },

    specialization: { type: String, required: true },
    experience: { type: Number, required: true },

    availability: [
        {
            day: {
                type: String,
                enum: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                required: true
            },
            startTime: { type: String, required: true },
            endTime: { type: String, required: true },
            shift: {
                type: String,
                enum: ["morning", "evening"],
                required: true
            }
        }
    ]

}, { timestamps: true });

export default mongoose.model("DoctorProfile", doctorProfileSchema);
