import Footer from "@/components/footer";
import InfoCard from "@/components/model-1/infoCard";
import Hero from "@/components/model-2/hero";
import InputsComponent from "@/components/model-2/inputComponents";
import React from "react";

const Page = () => {
  return (
    <div className=" h-full flex items-center flex-col  bg-gradient-to-b from-[#C6F7F5] via-white to-[#C6F7F5]">
      <Hero />
       <div className="flex gap-20">
        <InfoCard type={"heehe"}/>
        <InputsComponent />
      </div>
      <Footer />
    </div>
  );
};

export default Page;
