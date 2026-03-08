"use client";

import { useEffect, useState } from "react";
import axios from "axios";

interface Availability {
    day: string;
    shift: "morning" | "evening";
    startTime: string;
    endTime: string;
    _id: string;
}

interface DoctorProfile {
    _id: string;
    doctorId: {
        name: string;
        email: string;
        phone: string;
    };
    specialization: string;
    experience: number;
    availability: Availability[];
}

const DoctorProfilePage: React.FC = () => {
    const [profile, setProfile] = useState<DoctorProfile | null>(null);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
    });

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await axios.get(
                    `${process.env.NEXT_PUBLIC_API_URL}/user/profile`,
                    { withCredentials: true }
                );
                setProfile(res.data.data);

                // Initialize form with current data
                setFormData({
                    name: res.data.data.doctorId.name,
                    email: res.data.data.doctorId.email,
                    phone: res.data.data.doctorId.phone,
                });
            } catch (error) {
                console.log("Error fetching profile:", error);
            }
        };
        fetchProfile();
    }, []);

  

    if (!profile) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#020617] text-white">
                Loading profile...
            </div>
        );
    }

    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    const availabilityByDay = days.map((day) => ({
        day,
        shifts: profile.availability.filter((a) => a.day === day),
    }));

    return (
        <main className="min-h-screen bg-[#020617] text-white p-6 md:p-12">
            {/* Profile Header */}
            <div className="bg-[#0f111d] rounded-xl p-6 md:flex md:items-center md:justify-between mb-10 shadow-2xl border border-slate-800">
                <div className="flex items-center space-x-6">
                    <div className="w-24 h-24 bg-indigo-600 rounded-full flex items-center justify-center text-3xl font-bold text-white">
                        {profile.doctorId.name[0]}
                    </div>

                    {/* Display or Edit Form */}

                    <div>
                        <h1 className="text-3xl font-bold text-indigo-400">{profile.doctorId.name}</h1>
                        <p className="text-slate-300">{profile.doctorId.email}</p>
                        <p className="text-slate-400">
                            {profile.specialization} | {profile.experience} years experience
                        </p>
                        <p className="text-slate-400">{profile.doctorId.phone}</p>
                    </div>

                </div>

            </div>

            {/* Weekly Timetable */}
            <div className="bg-[#0f111d] rounded-xl shadow-2xl border border-slate-800 p-6 overflow-x-auto">
                <h2 className="text-2xl font-bold mb-6 text-indigo-400">Weekly Availability</h2>

                <table className="min-w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-[#1a1b2d]">
                            <th className="px-4 py-2 border-b border-slate-700">Day</th>
                            <th className="px-4 py-2 border-b border-slate-700">Shift</th>
                            <th className="px-4 py-2 border-b border-slate-700">Start Time</th>
                            <th className="px-4 py-2 border-b border-slate-700">End Time</th>
                        </tr>
                    </thead>
                    <tbody>
                        {availabilityByDay.map((day) =>
                            day.shifts.length > 0 ? (
                                day.shifts.map((shift, idx) => (
                                    <tr key={`${day.day}-${idx}`} className={idx % 2 === 0 ? "bg-[#1a1b2d]/80" : ""}>
                                        <td className="px-4 py-2 border-b border-slate-700">{day.day}</td>
                                        <td className="px-4 py-2 border-b border-slate-700 capitalize">{shift.shift}</td>
                                        <td className="px-4 py-2 border-b border-slate-700">{shift.startTime}</td>
                                        <td className="px-4 py-2 border-b border-slate-700">{shift.endTime}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr key={day.day} className="bg-[#1a1b2d]/50">
                                    <td className="px-4 py-2 border-b border-slate-700">{day.day}</td>
                                    <td colSpan={3} className="px-4 py-2 border-b border-slate-700 text-slate-400">
                                        No shifts
                                    </td>
                                </tr>
                            )
                        )}
                    </tbody>
                </table>
            </div>
        </main>
    );
};

export default DoctorProfilePage;
