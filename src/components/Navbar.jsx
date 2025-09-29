import React, { useState } from "react";
import { AiOutlineClose, AiOutlineMenu } from "react-icons/ai";
import { FaDiscord } from "react-icons/fa";
import logo from "../img/MOROCCO_HPC_LOGO.jpg";

export default function Navbar() {
  const [isNavVisible, setIsNavVisible] = useState(false);
  const handleNav = () => setIsNavVisible(v => !v);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      {/* Set the navbar height here */}
      <div className="max-w-[1240px] mx-auto px-4">
        <div className="flex items-center justify-between h-20 md:h-24 text-black">
          
          {/* Brand (fills navbar height, perfectly centered) */}
          <a href="/" className="flex items-center h-full shrink-0" aria-label="Morocco HPC Home">
          <div className="h-[70%] md:h-[80%] w-[190px] md:w-[230px] overflow-hidden flex items-center">
         <img
      src={logo}
      alt="Morocco HPC"
      className="w-full h-full object-cover drop-shadow-lg"
    />
  </div>
</a>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-5 text-lg font-medium">
            <li><a href="/" className="hover:border-b-2 hover:border-blue-500 transition">Home</a></li>
            <li><a href="conference" className="hover:border-b-2 hover:border-blue-500 transition">Events</a></li>
            <li><a href="webinars" className="hover:border-b-2 hover:border-blue-500 transition">Webinars</a></li>
            <li><a href="/newsletter" className="hover:border-b-2 hover:border-blue-500 transition">Facilities</a></li>
            <li><a href="about" className="hover:border-b-2 hover:border-blue-500 transition">About us</a></li>
            <li className="whitespace-nowrap">
              <a href="https://discord.com/invite/qHThzcDQ" target="_blank" rel="noopener noreferrer">
                <button className="flex items-center gap-2 px-5 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition">
                  <span>Join Us</span><FaDiscord size={20} />
                </button>
              </a>
            </li>
          </ul>

          {/* Mobile: Join + Menu Icon */}
          <div className="flex items-center gap-3 md:hidden">
            {!isNavVisible && (
              <a href="https://discord.gg/xH5gPM8d" target="_blank" rel="noopener noreferrer">
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition">
                  <span>Join Us</span><FaDiscord size={18} />
                </button>
              </a>
            )}
            <button onClick={handleNav} aria-label="Toggle navigation">
              {isNavVisible ? <AiOutlineClose size={24} /> : <AiOutlineMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Backdrop */}
      <div
        className={`${isNavVisible ? "fixed inset-0 bg-black/50 z-40" : "hidden"}`}
        onClick={handleNav}
      />

      {/* Mobile Menu */}
      <div
        className={`text-black fixed left-0 top-0 h-full w-[70%] max-w-[500px] bg-white shadow-lg transform ${
          isNavVisible ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-500 ease-in-out z-50`}
      >
        <div className="flex items-center justify-center pt-10">
          <a href="/" onClick={handleNav} aria-label="Morocco HPC Home">
            <h1 className="text-black font-bold text-3xl whitespace-nowrap">
              Morocco <span className="text-blue-500">HPC</span>
            </h1>
          </a>
        </div>
        <ul className="flex flex-col items-center pt-16 space-y-6 text-lg font-medium">
          <li><a href="/" onClick={handleNav} className="hover:border-b-2 hover:border-blue-500 transition">Home</a></li>
          <li><a href="conference" onClick={handleNav} className="hover:border-b-2 hover:border-blue-500 transition">Conferences</a></li>
          <li><a href="webinars" onClick={handleNav} className="hover:border-b-2 hover:border-blue-500 transition">Webinars</a></li>
          <li><a href="newsletter" onClick={handleNav} className="hover:border-b-2 hover:border-blue-500 transition">Facilities</a></li>
          <li><a href="about" onClick={handleNav} className="hover:border-b-2 hover:border-blue-500 transition">About Us</a></li>
        </ul>
      </div>
    </div>
  );
}
