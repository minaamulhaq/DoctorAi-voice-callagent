"use client";

import { useState, useEffect } from "react";
import axios from "axios";

interface Availability {
    day: string;
    shift: "morning" | "evening";
    startTime: string;
    endTime: string;
}

const daysOfWeek = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
];

// Convert 24hr input time to 12hr format
const convertTo12Hour = (time: string) => {
    if (!time) return "off";

    const [hour, minute] = time.split(":");
    let h = parseInt(hour);
    const ampm = h >= 12 ? "PM" : "AM";
    h = h % 12;
    h = h ? h : 12;

    return `${h}:${minute} ${ampm}`;
};

const DoctorSetup = () => {
    const [specialization, setSpecialization] = useState("");
    const [experience, setExperience] = useState<number | "">("");
    const [availability, setAvailability] = useState<Availability[]>([]);
    const [loading, setLoading] = useState(true);

    // ✅ Generate full week with OFF by default
    useEffect(() => {
        const fullWeek: Availability[] = [];

        daysOfWeek.forEach((day) => {
            fullWeek.push({
                day,
                shift: "morning",
                startTime: "off",
                endTime: "off",
            });

            fullWeek.push({
                day,
                shift: "evening",
                startTime: "off",
                endTime: "off",
            });
        });

        setAvailability(fullWeek);
        setLoading(false);
    }, []);

    const handleChange = (
        index: number,
        field: "startTime" | "endTime",
        value: string
    ) => {
        const updated = [...availability];

        if (!value) {
            updated[index][field] = "off";
        } else {
            updated[index][field] = convertTo12Hour(value);
        }

        setAvailability(updated);
    };

    const handleSubmit = async () => {
        if (!specialization || !experience) {
            alert("Fill specialization and experience");
            return;
        }

        console.log("Submitting:", { specialization, experience, availability });

        try {
            const res = await axios.post(
                `${process.env.NEXT_PUBLIC_API_URL}/user/setup`,
                {
                    specialization,
                    experience,
                    availability, // EXACT SCHEMA STRUCTURE
                },
                { withCredentials: true }
            );

            alert("Profile Setup Successfully ✅");
            console.log(res.data);
        } catch (error: any) {
            console.log("Setup error:", error.response?.data);
        }

    };

    if (loading)
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#020617] text-white">
                Loading...
            </div>
        );

    return (
        <div className="min-h-screen p-6 bg-[#020617] text-white">
            <div className="max-w-6xl mx-auto bg-[#0f111d] p-8 rounded-xl border border-slate-800">
                <h1 className="text-3xl font-bold text-indigo-400 mb-6">
                    Setup Doctor Profile
                </h1>

                {/* Specialization */}
                <div className="mb-4">
                    <p className="text-slate-400 mb-1">Specialization</p>
                    <input
                        value={specialization}
                        onChange={(e) => setSpecialization(e.target.value)}
                        className="w-full p-2 rounded bg-[#1a1b2d] border border-slate-700"
                        placeholder="Cardiology"
                    />
                </div>

                {/* Experience */}
                <div className="mb-6">
                    <p className="text-slate-400 mb-1">Experience (Years)</p>
                    <input
                        type="number"
                        value={experience}
                        onChange={(e) => setExperience(Number(e.target.value))}
                        className="w-full p-2 rounded bg-[#1a1b2d] border border-slate-700"
                    />
                </div>

                {/* Weekly Timetable */}
                <h2 className="text-2xl font-bold text-indigo-400 mb-4">
                    Weekly Timetable
                </h2>

                <div className="overflow-x-auto">
                    <table className="min-w-full border border-slate-700 text-sm">
                        <thead>
                            <tr className="bg-[#1a1b2d]">
                                <th className="p-3 border border-slate-700">Day</th>
                                <th className="p-3 border border-slate-700">Shift</th>
                                <th className="p-3 border border-slate-700">Start Time</th>
                                <th className="p-3 border border-slate-700">End Time</th>
                            </tr>
                        </thead>
                        <tbody>
                            {availability.map((slot, index) => (
                                <tr key={index}>
                                    <td className="p-3 border border-slate-700">
                                        {slot.day}
                                    </td>
                                    <td className="p-3 border border-slate-700 capitalize">
                                        {slot.shift}
                                    </td>
                                    <td className="p-3 border border-slate-700">
                                        <input
                                            type="time"
                                            onChange={(e) =>
                                                handleChange(index, "startTime", e.target.value)
                                            }
                                            className="bg-[#1a1b2d] p-1 rounded"
                                        />
                                        <div className="text-xs text-red-400">
                                            {slot.startTime === "off" ? "OFF" : slot.startTime}
                                        </div>
                                    </td>
                                    <td className="p-3 border border-slate-700">
                                        <input
                                            type="time"
                                            onChange={(e) =>
                                                handleChange(index, "endTime", e.target.value)
                                            }
                                            className="bg-[#1a1b2d] p-1 rounded"
                                        />
                                        <div className="text-xs text-red-400">
                                            {slot.endTime === "off" ? "OFF" : slot.endTime}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <button
                    onClick={handleSubmit}
                    className="mt-6 bg-green-600 hover:bg-green-700 px-4 py-3 rounded w-full font-semibold"
                >
                    Save Profile
                </button>
            </div>
        </div>
    );
};

export default DoctorSetup;
