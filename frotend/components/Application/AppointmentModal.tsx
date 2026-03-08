"use client";
import React from "react";

interface Appointment {
    patientName: string;
    patientEmail: string;
    patientPhone: string;
    date: string;
    startTime: string;
    endTime: string;
    status: string;
}

interface Props {
    appointment: Appointment | null;
    onClose: () => void;
}

const AppointmentModal: React.FC<Props> = ({ appointment, onClose }) => {
    if (!appointment) return null;

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
            <div className="bg-[#0f172a] w-[90%] max-w-md p-6 rounded-xl border border-slate-700 shadow-xl">
                <h2 className="text-xl font-bold text-indigo-400 mb-4">
                    Appointment Details
                </h2>

                <div className="space-y-2 text-gray-300 text-sm">
                    <p><strong>Name:</strong> {appointment.patientName}</p>
                    <p><strong>Email:</strong> {appointment.patientEmail}</p>
                    <p><strong>Phone:</strong> {appointment.patientPhone}</p>
                    <p><strong>Date:</strong> {appointment.date}</p>
                    <p>
                        <strong>Time:</strong> {appointment.startTime} - {appointment.endTime}
                    </p>
                    <p>
                        <strong>Status:</strong>{" "}
                        <span className="text-red-400 capitalize">
                            {appointment.status}
                        </span>
                    </p>
                </div>

                <button
                    onClick={onClose}
                    className="mt-6 w-full bg-indigo-600 hover:bg-indigo-700 py-2 rounded"
                >
                    Close
                </button>
            </div>
        </div>
    );
};

export default AppointmentModal;
