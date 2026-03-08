import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema(
    {
        doctorId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "DoctorAuth",
            required: true
        },

        patientName: { type: String, required: true },
        patientEmail: { type: String, required: true },
        patientPhone: { type: String, required: true },

        date: {
            type: String,   // "2026-02-20"
            required: true
        },

        startTime: {
            type: String,   // "10:30PM"
            required: true
        },

        endTime: {
            type: String,   // "10:45PM"
            required: true
        },

        status: {
            type: String,
            enum: ["scheduled", "completed", "canceled"],
            default: "scheduled"
        }

    }, { timestamps: true });

export default mongoose.model("Appointment", appointmentSchema);
