import mongoose from "mongoose";
import bcrypt from "bcrypt";

const doctorAuthSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    phone: {
        type: String,
        required: true
    },

    password: {
        type: String,
        required: true,
        minlength: 6
    },

    refreshToken: {
        type: String
    }

}, { timestamps: true });


// 🔐 Hash password before saving
doctorAuthSchema.pre("save", async function () {
    if (!this.isModified("password")) return;
    this.password = await bcrypt.hash(this.password, 10);
});


// 🔑 Compare password
doctorAuthSchema.methods.comparePassword = function (password) {
    return bcrypt.compare(password, this.password);
};


export default mongoose.model("DoctorAuth", doctorAuthSchema);
