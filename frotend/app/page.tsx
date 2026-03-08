"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion } from "framer-motion";
import { User, CalendarCheck, Activity } from "lucide-react";

const HomePage: React.FC = () => {
  return (
    <main className="relative min-h-screen  bg-[#020617] text-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center text-center py-32 px-6 overflow-hidden">
        {/* Grid Background */}
        <div className="absolute inset-0 grid grid-cols-12 grid-rows-12 gap-0 opacity-10">
          {Array.from({ length: 12 * 12 }).map((_, i) => (
            <div key={i} className="border border-slate-700/20 w-full h-full"></div>
          ))}
        </div>

        {/* Animated Gradient Blobs */}
        <motion.div
          animate={{ x: ["-50%", "50%", "-50%"], y: ["-50%", "50%", "-50%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-3xl top-1/4 left-1/4"
        ></motion.div>
        <motion.div
          animate={{ x: ["50%", "-50%", "50%"], y: ["50%", "-50%", "50%"] }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
          className="absolute w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-3xl bottom-1/4 right-1/4"
        ></motion.div>

        {/* Hero Text */}
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-6xl font-bold mb-6 z-10 relative"
        >
          Smart Healthcare, <span className="text-indigo-400">Simplified</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-slate-400 text-lg md:text-xl max-w-2xl mb-8 z-10 relative"
        >
          DoctorAI lets you manage appointments, patients, and insights—all from one powerful platform.
        </motion.p>

        {/* Hero Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="flex flex-col md:flex-row gap-4 z-10 relative"
        >
          <Link href="/signup">
            <Button className="bg-indigo-600 hover:bg-indigo-700 py-3 px-10 text-lg font-medium">
              Get Started
            </Button>
          </Link>
          <Link href="/login">
            <Button variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800 py-3 px-10 text-lg">
              Login
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
          className="bg-[#1a1b2d] p-8 rounded-xl shadow-lg border border-slate-800 flex flex-col items-center text-center"
        >
          <User className="w-12 h-12 text-indigo-400 mb-4" />
          <h3 className="text-xl font-semibold mb-2">Patient Management</h3>
          <p className="text-slate-400">
            Track your patients and appointments seamlessly in one platform.
          </p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
          className="bg-[#1a1b2d] p-8 rounded-xl shadow-lg border border-slate-800 flex flex-col items-center text-center"
        >
          <CalendarCheck className="w-12 h-12 text-indigo-400 mb-4" />
          <h3 className="text-xl font-semibold mb-2">Appointment Scheduler</h3>
          <p className="text-slate-400">
            Schedule and manage all your appointments efficiently.
          </p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
          className="bg-[#1a1b2d] p-8 rounded-xl shadow-lg border border-slate-800 flex flex-col items-center text-center"
        >
          <Activity className="w-12 h-12 text-indigo-400 mb-4" />
          <h3 className="text-xl font-semibold mb-2">AI Insights</h3>
          <p className="text-slate-400">
            Get smart analytics to improve your workflow and patient care.
          </p>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="text-center py-20 bg-[#020617] relative overflow-hidden">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-4xl font-bold mb-4"
        >
          Ready to transform your practice?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-slate-400 mb-8"
        >
          Sign up today and manage everything from one powerful AI-powered platform.
        </motion.p>
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
          className="inline-block"
        >
          <Link href="/signup">
            <Button className="bg-indigo-600 hover:bg-indigo-700 py-3 px-10 text-lg font-medium">
              Get Started
            </Button>
          </Link>
        </motion.div>
      </section>
    </main>
  );
};

export default HomePage;
