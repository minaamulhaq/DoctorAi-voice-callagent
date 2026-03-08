"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

import DoctorProfilePage from "@/components/Application/DoctorProfilePage";
import DoctorSetup from "@/components/Application/DoctorSetup";
import { useUser } from "@/context/userContext";

const DoctorMainPage: React.FC = () => {
    const [profileExists, setProfileExists] = useState<boolean | null>(null); // null = unknown, true/false = known
    const [loading, setLoading] = useState(true);

    const { user } = useUser(); // Use context user
    const router = useRouter();

    // Redirect to login if not logged in
    useEffect(() => {
        if (user === null) {
            router.push("/login");
        }
    }, [user, router]);

    // Check if doctor profile exists
    useEffect(() => {
        const checkProfile = async () => {
            try {
                const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/user/profile`, {
                    withCredentials: true,
                });

                setProfileExists(res.data.success === true);
            } catch (error: any) {
                if (error.response?.status === 404) {
                    setProfileExists(false); // Profile not found
                } else if (error.response?.status === 401) {
                    console.log("Unauthorized - redirecting to login");
                    router.push("/login");
                } else {
                    console.error("Unexpected error checking profile:", error);
                    setProfileExists(false);
                }
            } finally {
                setLoading(false);
            }
        };

        if (user) checkProfile(); // Only check profile if user is logged in
    }, [user, router]);

    // Loading state
    if (loading || profileExists === null) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#020617] text-white">
                Checking profile...
            </div>
        );
    }

    // Render profile page or setup page
    return profileExists ? <DoctorProfilePage /> : <DoctorSetup />;
};

export default DoctorMainPage;
