"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, User, CalendarCheck, Home, Stethoscope, LayoutDashboard, LogIn, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import axios from "axios";
import { useUser } from "@/context/userContext";

const Navbar: React.FC = () => {
    const [isOpen, setIsOpen] = useState<boolean>(false);

    // User state - null = logged out, object = logged in
    // const [user, setUser] = useState<{ name: string } | null>(null);
    const { user: contextUser, setUser: setContextUser, isUser: isUserContext, setIsUser: setIsUserContext } = useUser();
    console.log("Navbar render - user context:", { contextUser, isUserContext });
    const navLinks = [
        { name: "Home", href: "/", icon: Home },
        { name: "Appointments", href: "/appointments", icon: CalendarCheck },
    ];

    const handleLogout = async () => {

        setIsOpen(false);
        // Optionally: call API to logout
        try {
            const res = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/doctor/logout`, {}, { withCredentials: true });
            console.log("Logout response:", res);
            if (res.data.success) {
                setContextUser(null);
                setIsUserContext(false);
            }
        } catch (error: any) {
            console.error("Logout error:", error);
            throw new Error(error);
        }



    };

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-slate-800 bg-[#020617]/90 backdrop-blur-md text-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">

                    {/* Logo */}
                    <div className="flex items-center gap-2 group cursor-pointer">
                        <div className="bg-indigo-500 p-1.5 rounded-lg shadow-[0_0_15px_rgba(99,102,241,0.4)] transition-transform group-hover:scale-105">
                            <Stethoscope className="text-white w-6 h-6" />
                        </div>
                        <span className="font-bold text-xl tracking-tight text-white">
                            Doctor<span className="text-indigo-400">AI</span>
                        </span>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-2">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-800/50 transition-all"
                            >
                                <link.icon className="w-4 h-4" />
                                {link.name}
                            </Link>
                        ))}

                        <div className="h-6 w-[1px] bg-slate-800 mx-2" />

                        {/* Conditional Profile Dropdown */}
                        {isUserContext && contextUser ? (
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button
                                        variant="ghost"
                                        className="relative h-9 w-9 rounded-full bg-slate-800 border border-slate-700 hover:bg-slate-700 transition-colors"
                                    >
                                        <User className="w-5 h-5 text-indigo-400" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent
                                    align="end"
                                    className="w-56 bg-[#0f172a] border-slate-800 text-slate-200 shadow-2xl"
                                >
                                    <DropdownMenuLabel className="text-slate-400">{contextUser.name}</DropdownMenuLabel>
                                    <DropdownMenuSeparator className="bg-slate-800" />
                                    <DropdownMenuItem asChild className="focus:bg-slate-800 focus:text-white cursor-pointer">
                                        <Link href="/profile" className="flex items-center gap-2 w-full">
                                            <LayoutDashboard className="w-4 h-4" /> Dashboard
                                        </Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator className="bg-slate-800" />
                                    <DropdownMenuItem
                                        className="text-red-400 focus:bg-red-500/10 focus:text-red-400 cursor-pointer"
                                        onClick={handleLogout}
                                    >
                                        Logout
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        ) : (
                            <>
                                <Link href="/login">
                                    <Button variant="ghost">Login</Button>
                                </Link>
                                <Link href="/signup">
                                    <Button>Signup</Button>
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-slate-400 hover:text-white hover:bg-slate-800"
                        >
                            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </Button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <div
                className={cn(
                    "md:hidden absolute w-full bg-[#020617] border-b border-slate-800 transition-all duration-300 ease-in-out",
                    isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
                )}
            >
                <div className="px-4 pt-4 pb-8 space-y-2 shadow-2xl">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className="flex items-center justify-between p-4 rounded-xl text-base font-medium text-slate-300 bg-slate-900/50 hover:bg-indigo-500/10 hover:text-indigo-400 transition-all border border-transparent hover:border-indigo-500/20"
                        >
                            <div className="flex items-center gap-3">
                                <link.icon className="w-5 h-5" />
                                {link.name}
                            </div>
                            <ChevronRight className="w-4 h-4 opacity-50" />
                        </Link>
                    ))}

                    {/* Mobile Conditional User Menu */}
                    {isUserContext && contextUser ? (
                        <div className="pt-6 mt-4 border-t border-slate-800 space-y-2">
                            <Link
                                href="/profile"
                                onClick={() => setIsOpen(false)}
                                className="flex items-center justify-center gap-2 p-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white"
                            >
                                <LayoutDashboard className="w-5 h-5" /> Dashboard
                            </Link>
                            <Button
                                onClick={handleLogout}
                                className="w-full bg-red-500 hover:bg-red-600 text-white rounded-xl"
                            >
                                Logout
                            </Button>
                        </div>
                    ) : (
                        <div className="pt-6 mt-4 border-t border-slate-800 grid grid-cols-2 gap-3">
                            <Button asChild className="bg-indigo-600 hover:bg-indigo-700 text-white">
                                <Link href="/login" className="flex items-center justify-center gap-2">
                                    <LogIn className="w-4 h-4" /> Login
                                </Link>
                            </Button>
                            <Button asChild variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800">
                                <Link href="/signup" className="flex items-center justify-center gap-2">
                                    <LayoutDashboard className="w-4 h-4" /> Signup
                                </Link>
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
