"use client";
import React, { useState } from "react";
import dayjs from "dayjs";
import AppointmentModal from "@/components/Application/AppointmentModal";
import axios from "axios";
import { useEffect } from "react";
import { useUser } from "@/context/userContext";
import { useRouter } from "next/navigation";



const generateTimeSlots = () => {
    const slots = [];
    let start = dayjs().hour(9).minute(0);

    for (let i = 0; i < 96; i++) {
        slots.push(start.format("hh:mm A"));
        start = start.add(15, "minute");
    }

    return slots;
};

const CalendarGrid = () => {
    const [weekStart, setWeekStart] = useState(dayjs().startOf("week"));
    const [selectedAppointment, setSelectedAppointment] = useState<any>(null);
    const [appointments, setAppointments] = useState<any[]>([]);

    const { user } = useUser(); // Use context user
    const router = useRouter();

    // Redirect to login if not logged in
    useEffect(() => {
        if (user === null) {
            router.push("/login");
        }
    }, [user, router]);




    const timeSlots = generateTimeSlots();
    const days = [...Array(7)].map((_, i) => weekStart.add(i, "day"));

    const nextWeek = () => {
        setWeekStart(weekStart.add(7, "day"));

    };
    const prevWeek = () => setWeekStart(weekStart.subtract(7, "day"));

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                const startDate = weekStart.format("YYYY-MM-DD");
                const endDate = weekStart.clone().add(6, "day").format("YYYY-MM-DD"); // 🔹 clone() to prevent mutation

                const res = await axios.get(
                    `${process.env.NEXT_PUBLIC_API_URL}/appointment/all`,
                    {
                        params: { startDate, endDate },
                        withCredentials: true,
                    }
                );

                if (res.data.success) {
                    setAppointments(res.data.data); // 🔹 match backend 'data' key
                } else {
                    setAppointments([]); // 🔹 empty if no appointments
                }
            } catch (error) {
                console.error("Error fetching appointments", error);
                setAppointments([]); // 🔹 fallback
            }
        };

        if (user) fetchAppointments();
    }, [weekStart]);









    // Convert 24h to 12h format
    const convertTo12Hour = (time: string) => {
        return dayjs(`2024-01-01 ${time}`).format("hh:mm A");
    };

    const getAppointment = (date: any, time: string) => {
        return appointments.find(
            (appt) =>
                appt.date === date.format("YYYY-MM-DD") &&
                convertTo12Hour(appt.startTime) === time
        );
    };

    return (
        <div className="p-4 md:p-6 bg-[#020617] text-white min-h-screen">
            <h2 className="text-xl md:text-2xl font-bold mb-4 text-indigo-400">
                Weekly Appointment Calendar
            </h2>

            {/* Navigation */}
            <div className="flex flex-col sm:flex-row items-center justify-between mb-4 gap-2">
                <button
                    onClick={prevWeek}
                    className="bg-indigo-600 hover:bg-indigo-700 px-3 py-1 rounded"
                >
                    ⬅ Previous
                </button>

                <span>
                    {weekStart.format("DD MMM")} -{" "}
                    {weekStart.add(6, "day").format("DD MMM YYYY")}
                </span>

                <button
                    onClick={nextWeek}
                    className="bg-indigo-600 hover:bg-indigo-700 px-3 py-1 rounded"
                >
                    Next ➡
                </button>
            </div>

            {/* Calendar */}
            <div className="overflow-x-auto">
                <div className="w-full border border-slate-700">

                    {/* Header */}
                    <div className="grid grid-cols-[100px_repeat(7,1fr)]">
                        <div className="border border-slate-600 p-2 bg-[#1a1b2d]"></div>

                        {days.map((day, idx) => (
                            <div
                                key={idx}
                                className="border border-slate-600 p-2 text-center font-semibold bg-[#1a1b2d]"
                            >
                                {day.format("ddd")} <br />
                                {day.format("DD")}
                            </div>
                        ))}
                    </div>

                    {/* Time Rows */}
                    {timeSlots.map((time, rowIdx) => (
                        <div key={rowIdx} className="grid grid-cols-[100px_repeat(7,1fr)]">

                            {/* Time Column */}
                            <div className="border border-slate-600 p-1 text-xs md:text-sm bg-[#1a1b2d]">
                                {time}
                            </div>

                            {days.map((day, colIdx) => {
                                const appointment = getAppointment(day, time);
                                const isBooked = !!appointment;

                                return (
                                    <div
                                        key={colIdx}
                                        className={`border border-slate-700 h-14 text-xs flex items-center justify-center text-center cursor-pointer px-1
                      ${isBooked
                                                ? "bg-red-600 hover:bg-red-700"
                                                : "bg-green-800"
                                            }`}
                                        onClick={() => {
                                            if (isBooked) {
                                                setSelectedAppointment(appointment);
                                            }
                                        }}
                                    >
                                        {isBooked && (
                                            <div>
                                                <p className="font-semibold">
                                                    {appointment.patientName}
                                                </p>
                                                <p className="text-[10px]">
                                                    {appointment.patientEmail}
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    ))}
                </div>
            </div>

            {/* Modal */}
            <AppointmentModal
                appointment={selectedAppointment}
                onClose={() => setSelectedAppointment(null)}
            />
        </div>
    );
};

export default CalendarGrid;
