import { Heart, TriangleAlert } from "lucide-react";
import React from "react";

const Footer = () => {
  return (
    <div className="bg-[#111827] text-white py-6 mt-20 w-full ">
      <div>
        <div className="flex justify-center items-center text-start gap-2 text-[#EEA5A5] rounded-2xl border border-zinc-400/20 mx-60 py-5  bg-[#271925] px-4 mt-5 mb-10 ">
          <TriangleAlert />
          <h2>
            If you are experiencing severe chest pain, difficulty breathing,
            loss of consciousness, or any other life-threatening symptoms, call
            emergency services (122) immediately. <br></br>This tool is not a
            substitute for professional medical advice, diagnosis, or treatment.
          </h2>
        </div>

        <div className=" mt-5 border-t mx-50 text-sm text-zinc-400 border-gray-700 pt-6 flex flex-col md:flex-row justify-between items-center px-4 ">
          <span className="flex  gap-2  text-lg items-center">
            <Heart fill="red" className="text-red-400" />
            Aleris
          </span>
          Always consult with healthcare professionals
        </div>
      </div>
    </div>
  );
};

export default Footer;
