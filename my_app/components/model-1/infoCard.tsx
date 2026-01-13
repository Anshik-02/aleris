import { cn } from "@/lib/utils";
import React from "react";

const InfoCard = ({type} : any) => {
  const numbers = [
    { no: "1", title: "Fill out your health information and symptoms" },
    { no: "2", title: "Our AI analyzes your data using advanced algorithms" },
    { no: "3", title: "Receive personalized insights and recommendations" },
  ];
  return (
    <div className={cn(" border  border-rose-400 h-full rounded-2xl p-2 bg-white/50 shadow-2xl mt-20 ",type=="hero1"?"border-rose-400":"border-[#16bbb6]")}>
      <h2 className="text-xl font-semibold pt-4 ml-6">How it Works</h2>
      {numbers.map((no, key) => (
        <div key={key} className="flex items-center gap-3 m-4">
          <div className={cn("w-9 h-9 text-xl font-semibold rounded-full  items-center justify-center flex",type=="hero1"?"bg-rose-200 text-rose-400":"bg-[#B2F0EF] text-[#16BBB6]")}>
            {no.no}
          </div>
          <p className="text-sm font-light">{no.title}</p>
        </div>
      ))}
    </div>
  );
};

export default InfoCard;
