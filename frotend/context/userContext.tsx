// /context/UserContext.tsx
"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import axios from "axios";

// 🔹 Type for user (adjust fields as per your backend)
interface User {
    _id: string;
    name: string;
    email: string;
    phone: string;
    // add more fields if needed
}

// 🔹 Type for context value
interface UserContextType {
    user: User | null;
    setUser: (user: User | null) => void;
    isUser: boolean;
    setIsUser: (isUser: boolean) => void;
}

// 🔹 Type for provider props
interface UserProviderProps {
    children: ReactNode;
}

// 1️⃣ Create context
const UserContext = createContext<UserContextType | undefined>(undefined);

// 2️⃣ Provider component
export const UserProvider: React.FC<UserProviderProps> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isUser, setIsUser] = useState<boolean>(false);
    // Optional: fetch user info on page load
    console.log("UserProvider mounted, fetching user info...");
    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/doctor/me`, {
                    withCredentials: true,
                });
                if (res.data.success) {
                    console.log("User info fetched:", res.data.data);
                    setUser(res.data.data); // set user if logged in
                    setIsUser(true);
                } else {
                    setUser(null); // no user
                    setIsUser(false);
                }
            } catch (error) {
                console.error("Error fetching user", error);
                setUser(null);
            }
        };

        fetchUser();
    }, []);

    return (
        <UserContext.Provider value={{ user, setUser, isUser, setIsUser }}>
            {children}
        </UserContext.Provider>
    );
};

// 3️⃣ Custom hook for easy access
export const useUser = (): UserContextType => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error("useUser must be used within a UserProvider");
    }
    return context;
};
