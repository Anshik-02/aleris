"use client";
import { Heart, HeartPlus, icons, Shield } from "lucide-react";
import React from "react";

const badges = [
  { icon: <HeartPlus />, title: "AI-Powered Analysis" },
  { icon: <Shield />, title: "Data Privacy & Security" },
  { icon: <Heart />, title: "Instant Risk Assessment" },
];

const HeroSection = () => {
  return (
    <div className="text-center flex flex-col items-center border-b border-rose-200  gap-6  w-full bg-gradient-to-br from-white to-[#fff0f2]">
      <Heart
        fill="#FF637E"
        size={80}
        className=" text-rose-400 mt-20"
        style={{
          animation: "heartbeat 5s ease-in-out infinite",
          filter: "drop-shadow(0 0 20px rgba(255, 99, 126, 0.6))",
        }}
      />

      <style jsx>{`
        @keyframes heartbeat {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.3);
          }
        }
      `}</style>

      <div>
        <h1 className="text-6xl font-bold text-black">Your Overall Health,</h1>
        <h1 className="text-6xl font-bold text-rose-400">Our Priority</h1>
        <p className="mt-3 leading-relaxed text-gray-600 text-2xl">
          Get instant AI-powered insights about your coverall health. Share
          <br></br>your symptoms and receive personalized risk assessment in
          seconds.
        </p>
      </div>
      <div className="flex gap-10 mt-5 mb-30 border-b border-rose-200 pb-10">
        {badges.map((badge) => (
          <div
            key={badge.title}
            className="flex items-center gap-3 mt-6 shadow-md rounded-full px-5 py-2  bg-white hover:bg-white/60 cursor-pointer"
          >
            <div className="text-rose-400">{badge.icon}</div>
            <p className="text-md text-gray-600 font-medium">{badge.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeroSection;
