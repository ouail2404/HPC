import React, { useEffect, useRef, useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ToubkalImage from "../img/Toubkal_3.webp";
import MarwanImage from "../img/Marwan.jpeg";

/** Reusable section (shared structure & hierarchy) */
function FacilitySection({
  id,
  title,
  tagline,
  paragraphs = [],
  image,
  imageLeft = true,
  alt,
  className = "",
}) {
  return (
    <section
      id={id}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto py-16 px-6 md:px-12 ${className}`}
    >
      {/* Image */}
      <div className={`flex justify-center ${imageLeft ? "" : "lg:order-last"}`}>
        <img
          src={image}
          alt={alt}
          className="rounded-xl shadow-xl w-full max-w-2xl transition-transform duration-500 hover:scale-105"
          loading="lazy"
        />
      </div>

      {/* Text */}
      <div className="flex flex-col justify-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-[#3366FF] uppercase tracking-wide">
          {title}
        </h2>
        {tagline && (
          <p className="mt-3 text-gray-200 font-semibold uppercase tracking-wide">
            {tagline}
          </p>
        )}
        {paragraphs.map((p, i) => (
          <p
            key={i}
            className={`mt-4 ${i === 0 ? "text-gray-300" : "text-gray-400"} text-base md:text-lg leading-relaxed`}
          >
            {p}
          </p>
        ))}
      </div>
    </section>
  );
}

export default function Facilities() {
  // Reveal Marwan when scrolled into view
  const marwanRef = useRef(null);
  const [marwanVisible, setMarwanVisible] = useState(false);

  useEffect(() => {
    const el = marwanRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setMarwanVisible(true);
      },
      { root: null, rootMargin: "0px", threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="w-full bg-black text-white">
      <Navbar />

      {/* Spacer to offset fixed Navbar height (match your Navbar h-20 md:h-24) */}
      <div className="h-20 md:h-24" />

      {/* 1) TOUBKAL — FIRST SCREEN ONLY */}
      {/* min-h is viewport height minus navbar height so it's exactly one screen */}
      <div className="min-h-[calc(100vh-5rem)] md:min-h-[calc(100vh-6rem)] flex items-center">
        <FacilitySection
          id="toubkal"
          title="Toubkal Supercomputer"
          tagline="Leading the Way in African Supercomputing"
          image={ToubkalImage}
          imageLeft={true}
          alt="Toubkal Supercomputer"
          paragraphs={[
            "Africa's most powerful supercomputer, driving innovation in AI, climate research, and scientific discovery.",
            "Built to tackle real-world challenges and accelerate global technological progress for academia and industry.",
          ]}
          // subtle entrance on page load
          className="animate-fadeInUp"
        />
      </div>

      {/* Optional scroll indicator */}
      <div className="flex justify-center pb-4 -mt-6 md:-mt-10">
        <span className="text-gray-400 text-sm md:text-base opacity-80">
          Scroll to see more ↓
        </span>
      </div>

      {/* 2) MARWAN — appears when scrolled */}
      <div
        ref={marwanRef}
        className={`transition-all duration-700 ease-out ${
          marwanVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <FacilitySection
          id="marwan"
          title="Marwan Supercomputer"
          tagline="Morocco’s National HPC Network"
          image={MarwanImage}
          imageLeft={false}
          alt="Marwan Supercomputer"
          paragraphs={[
            "The Marwan HPC Network connects and empowers universities, businesses, and government institutions.",
            "With ultra-fast 10G connectivity, Marwan enables real-time collaboration for AI, financial modeling, engineering, and cybersecurity—shaping Morocco’s digital transformation.",
          ]}
        />
      </div>

      <Footer />
    </div>
  );
}
