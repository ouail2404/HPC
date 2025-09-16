import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ToubkalBackground from "../img/Toubkal_3.webp"; // Corrected Path
import MarwanImage from "../img/Marwan.jpeg"; // Corrected Path

export default function Facilities() {
  return (
    <div className="w-full bg-black text-white">
      {/* Navbar */}
      <Navbar />

      {/* Toubkal Supercomputer Section - Full Background */}
      <div
        className="relative w-full h-[80vh] flex items-center justify-center text-center bg-cover bg-center"
        style={{
          backgroundImage: `url(${ToubkalBackground})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black opacity-70"></div>

        {/* Text Content */}
        <div className="relative z-10 px-6 max-w-4xl animate-fadeInUp text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#3366FF] uppercase tracking-wide">
            Toubkal Supercomputer
          </h1>
          <h2 className="text-md md:text-lg font-semibold mt-4 tracking-wide uppercase text-gray-200">
            Leading the Way in African Supercomputing
          </h2>
          <p className="mt-6 text-gray-300 text-md md:text-lg leading-relaxed">
            Africa's most powerful supercomputer, driving innovation in AI,
            climate research, and scientific discovery. Designed to tackle
            real-world challenges and accelerate global technological progress.
          </p>
        </div>
      </div>

      {/* Marwan Supercomputer Section - Image Left, Text Right */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto py-16 px-6 md:px-12">
        {/* Left - Image */}
        <div className="flex justify-center">
          <img
            src={MarwanImage}
            alt="Marwan Supercomputer"
            className="rounded-lg shadow-lg w-full max-w-lg transition-transform duration-500 hover:scale-105"
            loading="lazy"
          />
        </div>

        {/* Right - Text */}
        <div className="flex flex-col justify-center text-left animate-fadeInRight">
          <h2 className="text-3xl md:text-4xl font-bold text-[#3366FF] uppercase tracking-wide">
            What is Marwan Supercomputer?
          </h2>
          <p className="mt-4 text-gray-300 text-md md:text-lg leading-relaxed">
            The Marwan HPC Network is Morocco’s national high-performance
            computing system, designed to connect and empower universities,
            businesses, and government institutions.
          </p>
          <p className="mt-4 text-gray-400 text-sm md:text-md">
            With ultra-fast 10G connectivity, Marwan enables real-time
            collaboration for AI, financial modeling, engineering, and
            cybersecurity. Researchers and businesses alike leverage its
            computing power to drive next-generation innovation.
          </p>
          <p className="mt-4 text-gray-400 text-sm md:text-md">
            By offering accessible, cutting-edge computing resources,
            Marwan is shaping the future of technology and digital transformation
            in Morocco.
          </p>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
