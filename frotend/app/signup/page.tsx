"use client";

import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Mail, Lock, User, Phone } from "lucide-react";
import Link from "next/link";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/userContext";

const SignupPage: React.FC = () => {
    const router = useRouter();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");

    const { isUser } = useUser();
    const handleSignup = async () => {
        if (!name || !email || !phone || !password) {
            alert("Please fill all fields.");
            return;
        }

        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_API_URL}/doctor/signup`,
                { name, email, phone, password },
                { withCredentials: true } // cookies support
            );

            console.log("Signup response:", response.data);

            if (response.data.success) {
                alert("Signup successful! You can now login.");
                router.push("/login");
            }
        } catch (error: any) {
            console.error("Signup error:", error.message);
            alert(error.response?.data?.message || "Signup failed. Try again.");
        }
    };

    useEffect(() => {
        if (isUser) {
            router.push("/profile"); // or /dashboard
        }
    }, [isUser, router]);
    return (
        <main className="min-h-screen flex flex-col md:flex-row bg-[#020617] text-slate-200">
            {/* Left Side - Dark Gradient + Shapes */}
            <div className="md:w-1/2 flex items-center justify-center relative overflow-hidden p-10 bg-gradient-to-br from-[#0f111d] to-[#1a1b2d]">
                <div className="absolute top-10 left-10 w-40 h-40 bg-indigo-600/10 rounded-full animate-pulse"></div>
                <div className="absolute bottom-20 right-16 w-60 h-60 bg-blue-600/10 rounded-full animate-ping"></div>
                <div className="absolute top-1/3 right-1/4 w-32 h-32 bg-indigo-500/5 rounded-full animate-bounce"></div>

                <div className="relative z-10 text-center">
                    <h1 className="text-white text-4xl md:text-5xl font-bold mb-4">
                        Join Doctor <span className="text-indigo-400">AI</span>
                    </h1>
                    <p className="text-white/70 text-lg md:text-xl">
                        Create your account and manage your appointments easily
                    </p>
                </div>
            </div>

            {/* Right Side - Dark Signup Card */}
            <div className="md:w-1/2 flex justify-center items-center p-10">
                <div className="bg-[#0f111d] shadow-2xl rounded-xl w-full max-w-md p-8 border border-slate-800">
                    <h2 className="text-2xl font-bold mb-6 text-center text-white">
                        Create Your Account
                    </h2>

                    {/* Name Input */}
                    <div className="mb-4 relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <Input
                            type="text"
                            placeholder="Full Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="pl-10 bg-[#1a1b2d] border-slate-700 text-white placeholder:text-slate-400"
                        />
                    </div>

                    {/* Email Input */}
                    <div className="mb-4 relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <Input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="pl-10 bg-[#1a1b2d] border-slate-700 text-white placeholder:text-slate-400"
                        />
                    </div>

                    {/* Phone Input */}
                    <div className="mb-4 relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <Input
                            type="text"
                            placeholder="Phone Number"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="pl-10 bg-[#1a1b2d] border-slate-700 text-white placeholder:text-slate-400"
                        />
                    </div>

                    {/* Password Input */}
                    <div className="mb-4 relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <Input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="pl-10 bg-[#1a1b2d] border-slate-700 text-white placeholder:text-slate-400"
                        />
                    </div>

                    {/* Signup Button */}
                    <Button
                        onClick={handleSignup}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 mt-4"
                    >
                        Sign Up
                    </Button>

                    {/* Login Link */}
                    <p className="mt-4 text-center text-slate-400">
                        Already have an account?{" "}
                        <Link href="/login" className="text-indigo-400 hover:underline">
                            Login
                        </Link>
                    </p>
                </div>
            </div>
        </main>
    );
};

export default SignupPage;
