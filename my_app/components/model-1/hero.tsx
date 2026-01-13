import { Info } from "lucide-react";
import React from "react";

const Hero = () => {
  return (
    <div className="text-black text-center  pt-40">
      <div className="mt-10">
        <div className="flex text-6xl items-center justify-center text-center font-semibold text-semibold gap-3">
          {" "}
          <h2>Heart Health </h2>
          <h2 className="text-[#FF637E]">Consultation</h2>
        </div>
        <p className="text-xl font-light text-zinc-600">
          Share your symptoms and health metrics to receive AI-powered insights
          about your<br></br> cardiovascular health
        </p>
      </div>

      <div className="mt-25 flex items-center  text-left border border-rose-400 rounded-2xl p-6 bg-[#FFF1F2] text-rose-400  mx-60 space-y-4">
       <Info className="w-8 h-8 mr-4" />
        <p>
          Important: This tool provides educational information only and is not
          a substitute for professional medical advice. Always consult with a
          healthcare provider for diagnosis and treatment.
        </p>
      </div>
    </div>
  );
};

export default Hero;
