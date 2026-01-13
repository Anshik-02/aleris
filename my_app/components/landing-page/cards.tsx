import { Brain, GitGraph, Heart, icons, Stethoscope } from "lucide-react";
import React from "react";
import { Button } from "../ui/button";


const cards = [
  {
    icon: <Brain />,
    title: "AI-Powered Precision",
    description:
      "Leverage advanced AI algorithms to deliver highly accurate health assessments tailored to your unique profile.",
  },
  {
    icon: <Stethoscope />,
    title: "Expert Medical Insights",
    description:
      "Benefit from assessments developed in collaboration with leading healthcare professionals to ensure reliability and trustworthiness.",
  },
  {
    icon: <GitGraph />,
    title: "Comprehensive Analysis",
    description:
      "Receive a full-body health evaluation that covers a wide range of conditions and symptoms for holistic well-being.",
  },
  {
    icon: <Heart />,
    title: "User-Friendly Experience",
    description:
      "Enjoy an intuitive and easy-to-use platform that makes health assessments accessible to everyone, anytime.",
  },
];

const Cards = () => {
  return (
    <div className="flex flex-col items-center text-center gap-2 mt-20 mb-20 px-4">
      <h3 className="text-5xl font-semibold ">Why Choose Our Assessment?</h3>
      <p className="text-2xl font-light leading-relaxed  text-zinc-600">
        Cutting-edge AI technology meets cardiovascular expertise
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10 justify-items-center">
        {cards.map((card, index) => (
          <div
            key={index}
            className="border rounded-2xl shadow-lg p-8 flex flex-col items-center text-center gap-4 hover:scale-105 hover:shadow-2xl transition-all duration-300 w-full max-w-md bg-white"
          >
            <div className="bg-blue-100 text-blue-600 rounded-full p-4">
              {card.icon}
            </div>
            <h4 className="text-2xl font-semibold mt-2">{card.title}</h4>
            <p className="text-zinc-600 text-lg">{card.description}</p>
          </div>
        ))}
      </div>
      <div className="mt-20 mx-auto max-w-5xl text-center border border-white/20 rounded-2xl bg-gradient-to-r from-red-500 to-rose-400 shadow-lg p-12 flex flex-col items-center justify-center gap-8">
        <div className="px-6 md:px-16">
          <h3 className="text-4xl md:text-5xl font-semibold text-white mb-4">
            Take Control of Your Health in Just a Few Clicks
          </h3>
          <p className="text-lg md:text-xl text-zinc-100 leading-relaxed">
            Get a quick, AI-powered assessment of your overall wellness. Simply
            enter a few details, and our intelligent system will analyze your
            health indicators — giving you personalized insights to stay
            informed and proactive about your body.
          </p>
        </div>

        <Button className="bg-white cursor-pointer text-rose-500 font-semibold text-lg px-10 py-4 rounded-xl shadow-md hover:bg-rose-50 hover:shadow-xl transition-all duration-300">
          Get Started & Get Assessed
        </Button>
      </div>
    </div>
  );
};

export default Cards;
