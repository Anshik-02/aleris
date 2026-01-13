import { Info } from "lucide-react";
import React from "react";

const Hero = () => {
  return (
    <div className="text-black text-center  pt-40">
      <div className="mt-10">
        <div className="flex text-5xl items-center justify-center text-center font-semibold text-semibold gap-3">
          {" "}
          <h2>Your Health Assessment Results</h2>

        </div>
        <p className="text-xl font-light text-zinc-600">
          Review your submitted information and AI-generated insights below
        </p>
      </div>

    
    </div>
  );
};

export default Hero;
