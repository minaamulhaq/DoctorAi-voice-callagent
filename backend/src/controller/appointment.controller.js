import appointmentModel from "../models/appointment.model.js";
import doctorAuthModel from "../models/doctorAuth.model.js";
import doctorProfileModel from "../models/doctorProfile.model.js";

// Helper → generate 15 min end time
const generateEndTime = (startTime) => {
    const [hours, minutes] = startTime.split(":").map(Number);
    const dateObj = new Date();
    dateObj.setHours(hours);
    dateObj.setMinutes(minutes + 15); // 15-min slot

    const endHours = String(dateObj.getHours()).padStart(2, "0");
    const endMinutes = String(dateObj.getMinutes()).padStart(2, "0");

    return `${endHours}:${endMinutes}`;
};

// Helper → get day from date
const getDayFromDate = (dateString) => {
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const date = new Date(dateString);
    return days[date.getDay()];
};

// Helper → check if date/time is in past or <30 min
const isPastDateTime = (date, startTime) => {
    const appointmentDateTime = new Date(`${date}T${startTime}:00`);
    const minBookingTime = new Date();
    minBookingTime.setMinutes(minBookingTime.getMinutes() + 30);

    return appointmentDateTime < minBookingTime;
};

// Generate next 15-min slots within start & end time
const generateSlots = (startTime, endTime) => {
    const slots = [];
    let [hours, minutes] = startTime.split(":").map(Number);
    const [endHours, endMinutes] = endTime.split(":").map(Number);

    while (hours < endHours || (hours === endHours && minutes < endMinutes)) {
        slots.push(`${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`);
        minutes += 15;
        if (minutes >= 60) {
            hours += 1;
            minutes -= 60;
        }
    }
    return slots;
};
const convertTo24Hour = (time12h) => {
    const [time, modifier] = time12h.split(" ");
    let [hours, minutes] = time.split(":").map(Number);

    if (modifier === "PM" && hours !== 12) hours += 12;
    if (modifier === "AM" && hours === 12) hours = 0;

    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
};

export const bookApointment = async (req, res) => {
    try {

        const doctorEmail = "haqsab786@gmail.com"
        const { patientName, patientEmail, patientPhone, date, startTime } = req.body;


        // Validation
        if (!doctorEmail || !patientName || !patientEmail || !patientPhone || !date || !startTime) {
            return res.status(400).json({ success: false, message: "All fields are required" });
        }
        const requestedTime = startTime.includes("AM") || startTime.includes("PM")
            ? convertTo24Hour(startTime)
            : startTime;

        // Check past or less than 30-min appointments
        if (isPastDateTime(date, requestedTime)) {
            return res.status(400).json({
                success: false,
                message: "Cannot book appointment in the past or less than 30 minutes from now"
            });
        }

        // Find doctor
        const doctor = await doctorAuthModel.findOne({ email: doctorEmail });
        if (!doctor) return res.status(404).json({ success: false, message: "Doctor not found" });

        // Find doctor profile
        const profile = await doctorProfileModel.findOne({ doctorId: doctor._id });
        if (!profile) return res.status(404).json({ success: false, message: "Doctor profile not set" });

        // Check day availability
        const dayName = getDayFromDate(date);


        const workingSlots = profile.availability.filter(slot => slot.day === dayName);


        console.log(`Doctor's availability on ${dayName}:`, workingSlots);
        if (workingSlots.length === 0) return res.status(400).json({ success: false, message: `Doctor is not available on ${dayName}` });

        const workingRanges = workingSlots.map(slot => {
            return {
                start: convertTo24Hour(slot.startTime),
                end: convertTo24Hour(slot.endTime),
                shift: slot.shift
            };
        });

        // Check if requested time falls inside ANY shift
        const isWithinWorkingHours = workingRanges.some(range =>
            requestedTime >= range.start && requestedTime < range.end
        );
        console.log("workingranges ", workingRanges);
        console.log(`Requested time ${requestedTime} is within working hours:`, isWithinWorkingHours);
        if (!isWithinWorkingHours) {
            return res.status(400).json({
                success: false,
                message: `Requested time is outside doctor's working hours`,
                workingHours: workingRanges
            });
        }

        const isAlreadyBooked = await appointmentModel.findOne({
            doctorId: doctor._id,
            date,
            startTime: requestedTime,
            status: "scheduled"
        });

        if (isAlreadyBooked) {

            // 1️⃣ Get all booked slots for that date
            const bookedAppointments = await appointmentModel.find({
                doctorId: doctor._id,
                date,
                status: "scheduled"
            });

            const bookedTimes = bookedAppointments.map(app => app.startTime);

            // 2️⃣ Generate all possible slots from working shifts
            let allAvailableSlots = [];

            workingRanges.forEach(range => {
                const slots = generateSlots(range.start, range.end);
                allAvailableSlots = [...allAvailableSlots, ...slots];
            });

            // 3️⃣ Remove already booked slots
            const freeSlots = allAvailableSlots.filter(slot =>
                !bookedTimes.includes(slot)
            );

            // 4️⃣ Remove past slots if today
            const validSlots = freeSlots.filter(slot =>
                !isPastDateTime(date, slot)
            );

            // 5️⃣ Suggest next 3 closest slots after requested time
            const suggestedSlots = validSlots
                .filter(slot => slot > requestedTime)
                .slice(0, 3);

            return res.status(409).json({
                success: false,
                message: "Selected time is already booked",
                suggestedSlots: suggestedSlots.length > 0 ? suggestedSlots : validSlots.slice(0, 3)
            });
        }





        // Create appointment
        const endTime = generateEndTime(requestedTime);



        const appointment = await appointmentModel.create({
            doctorId: doctor._id,
            patientName,
            patientEmail,
            patientPhone,
            date,
            startTime: requestedTime,
            endTime,
            status: "scheduled"
        });

        return res.status(201).json({ success: true, message: "Appointment booked successfully", appointment });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ success: false, message: "Server Error" });
    }
};

export const cancelAppointment = async (req, res) => {
    try {
        const { patientEmail, date, startTime } = req.body;
        // 1️⃣ Validate required fields
        if (!patientEmail || !date) {
            return res.status(400).json({
                success: false,
                message: "Patient email, date, and start time are required"
            });
        }
        let requestedTime;
        if (startTime && (startTime.includes("AM") || startTime.includes("PM"))) {
            requestedTime = startTime.includes("AM") || startTime.includes("PM")
                ? convertTo24Hour(startTime)
                : startTime;
        }


        // 3️⃣ Find the appointment
        const appointment = await appointmentModel.findOne({
            patientEmail,
            date,
            status: "scheduled"
        });

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: "No scheduled appointment found for this email/date/time"
            });
        }
        // past apointment cannot canceled 
        if (isPastDateTime(date, appointment.startTime)) {
            return res.status(400).json({
                success: false,
                message: "Cannot cancel past appointments",
            });
        }
        // 4️⃣ Cancel the appointment
        appointment.status = "canceled";
        await appointment.save();

        return res.status(200).json({
            success: true,
            message: "Appointment canceled successfully",
            appointment
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};




export const getAppointmentsForDoctor = async (req, res) => {
    try {
        // 🔹 Doctor ID comes from auth middleware
        const doctorId = req.doctor._id;

        // 🔹 Extract startDate and endDate from query parameters
        const { startDate, endDate } = req.query;

        if (!startDate || !endDate) {
            return res.status(400).json({
                success: false,
                message: "Start date and end date are required"
            });
        }

        // 🔹 Find appointments within the date range
        const appointments = await appointmentModel
            .find({
                doctorId,
                date: { $gte: startDate, $lte: endDate }
            })
            .sort({ date: 1, startTime: 1 });

        if (!appointments.length) {
            return res.status(201).json({
                success: false,
                message: "No appointments found for this doctor in the selected week",
                data: []
            });
        }

        return res.status(200).json({
            success: true,
            data: appointments, // 🔹 use 'data' key to match frontend
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};




export const getAppointmentsByPatientEmail = async (req, res) => {
    try {
        const { patientEmail, date } = req.body; // Body se email le rahe hain

        if (!patientEmail) {
            return res.status(400).json({
                success: false,
                message: "Patient email is required"
            });
        }
        let filter = { patientEmail };
        if (date) {
            filter.date = date;
        }
        const appointments = await appointmentModel
            .find(filter)
            .sort({ date: 1, startTime: 1 });

        if (appointments.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No appointments found for this patient"
            });
        }

        return res.status(200).json({
            success: true,
            appointments: appointments[0],
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};
