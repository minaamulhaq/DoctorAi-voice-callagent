import express from "express";
import doctorAuthRouter from "./routes/doctorAuth.router.js";
import cors from "cors";
const app = express();

const allowedOrigins = [
    process.env.FRONTEND_URL,
    "http://localhost:3000",
].filter(Boolean);

const corsOptions = {
    origin: (origin, callback) => {
        if (!origin) {
            return callback(null, true);
        }

        if (allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        return callback(new Error("Not allowed by CORS"));
    },
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    credentials: true,
};

app.use(cors(corsOptions));
app.options(/.*/, cors(corsOptions));

app.use(express.urlencoded({ extended: true, limit: "16kb" }));


import cookieParser from "cookie-parser";

app.use(express.json());
app.use(cookieParser());

app.use("/api/v1/doctor", doctorAuthRouter);
import appointmentRouter from "./routes/apointment.route.js";
app.use("/api/v1/appointment", appointmentRouter);
import doctorProfileRouter from "./routes/doctorProfile.route.js";
app.use("/api/v1/user", doctorProfileRouter);


export { app };