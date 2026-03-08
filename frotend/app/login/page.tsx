"use client";
import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Mail, Lock } from "lucide-react";
import Link from "next/link";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/userContext";


const LoginPage: React.FC = () => {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { user, setUser, setIsUser } = useUser();

    const handleLogin = async () => {

        if (!email || !password) {
            alert("Please enter email and password.");
            return;
        }
        // TODO: Call backend API
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_API_URL}/doctor/login`,
                { email, password },
                { withCredentials: true } // must
            );
            console.log("Login response:", response.data);
            if (response.data.success) {
                // Set user in context
                setUser(response.data.user);
                setIsUser(true);
                // Redirect to dashboard or home page

                router.push("/profile");
            }
        } catch (error: any) {
            console.log("Login error:", error.message);
        }

        console.log({ email, password });
    };

    useEffect(() => {
        if (user) {
            router.push("/profile"); // or /dashboard
        }
    }, [user, router]); // If already logged in, redirect to profile

    return (
        <main className="min-h-screen flex flex-col md:flex-row bg-[#020617] text-slate-200">
            {/* Left Side - Dark Gradient + Abstract Shapes */}
            <div className="md:w-1/2 flex items-center justify-center relative overflow-hidden p-10 bg-gradient-to-br from-[#0f111d] to-[#1a1b2d]">
                {/* Floating abstract circles */}
                <div className="absolute top-10 left-10 w-40 h-40 bg-indigo-600/10 rounded-full animate-pulse"></div>
                <div className="absolute bottom-20 right-16 w-60 h-60 bg-blue-600/10 rounded-full animate-ping"></div>
                <div className="absolute top-1/3 right-1/4 w-32 h-32 bg-indigo-500/5 rounded-full animate-bounce"></div>

                {/* Logo / Text */}
                <div className="relative z-10 text-center">
                    <h1 className="text-white text-4xl md:text-5xl font-bold mb-4">
                        Welcome to Doctor <span className="text-indigo-400">AI</span>
                    </h1>
                    <p className="text-white/70 text-lg md:text-xl">
                        Secure login to manage your appointments and dashboard
                    </p>
                </div>
            </div>

            {/* Right Side - Dark Login Card */}
            <div className="md:w-1/2 flex justify-center items-center p-10">
                <div className="bg-[#0f111d] shadow-2xl rounded-xl w-full max-w-md p-8 border border-slate-800">
                    <h2 className="text-2xl font-bold mb-6 text-center text-white">
                        Login to Your Account
                    </h2>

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

                    {/* Login Button */}
                    <Button
                        onClick={handleLogin}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 mt-4"
                    >
                        Login
                    </Button>

                    {/* Signup Link */}
                    <p className="mt-4 text-center text-slate-400">
                        Don't have an account?{" "}
                        <Link href="/signup" className="text-indigo-400 hover:underline">
                            Sign Up
                        </Link>
                    </p>
                </div>
            </div>
        </main>
    );
};

export default LoginPage;
