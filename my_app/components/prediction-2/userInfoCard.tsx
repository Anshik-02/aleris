"use client";

import { Stethoscope } from "lucide-react";
import React, { useEffect, useState } from "react";

interface KidneyFormData {
  age: number;
  sex: string;
  bp: number;
  htn: string;
  sg: number;
  al: number;
  bgr: number;
  bu: number;
  sc: number;
  hemo: number;
  pcv: number;
  dm: string;
  cad: string;
}

const UserInfoCard = () => {
  const [formData, setFormData] = useState<KidneyFormData | null>(null);

  useEffect(() => {
    const storedData = sessionStorage.getItem("fullData");
    if (storedData) {
      try {
        const parsed = JSON.parse(storedData);
        setFormData(parsed.formData);
      } catch (err) {
        console.error("Failed to parse session data:", err);
      }
    }
  }, []);

  if (!formData) {
    return (
      <div className="mt-20 text-center text-gray-500">
        No data found. Please fill the form again.
      </div>
    );
  }

  return (
    <div className="w-3xl mt-20 bg-[#E9FBFB] border border-[#B2F0EF] shadow-2xl rounded-xl p-7 flex flex-col gap-6">
 
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-[#16BBB6] rounded-xl flex justify-center items-center">
          <Stethoscope className="text-white" />
        </div>
        <span className="flex flex-col">
          <h3 className="text-2xl font-semibold">Kidney Health Data</h3>
          <p className="font-light">Submitted information summary</p>
        </span>
      </div>

   
      <div className="rounded-xl p-6 bg-white/50 text-[#007F7F] space-y-6 border border-[#B2F0EF] shadow-xl">
        <h3 className="text-lg font-semibold text-[#16BBB6]">Personal Information</h3>
        <div className="grid grid-cols-2 gap-6">
          <InfoCard label="Age" value={`${formData.age} years`} />
          <InfoCard label="Gender" value={formData.sex} />
        </div>

      
        <h3 className="text-lg font-semibold text-[#16BBB6] mt-6">Vital Signs & Measurements</h3>
        <div className="grid grid-cols-2 gap-6">
          <InfoCard label="Blood Pressure" value={`${formData.bp} mm Hg`} />
          <InfoCard label="Hypertension" value={formData.htn} />
        </div>


        <h3 className="text-lg font-semibold text-[#16BBB6] mt-6">Urine Test Results</h3>
        <div className="grid grid-cols-2 gap-6">
          <InfoCard label="Specific Gravity" value={formData.sg.toString()} />
          <InfoCard label="Albumin" value={formData.al.toString()} />
        </div>

  
        <h3 className="text-lg font-semibold text-[#16BBB6] mt-6">Blood Test Parameters</h3>
        <div className="grid grid-cols-2 gap-6">
          <InfoCard label="Blood Glucose Random" value={`${formData.bgr} mg/dl`} />
          <InfoCard label="Blood Urea" value={`${formData.bu} mg/dl`} />
          <InfoCard label="Serum Creatinine" value={`${formData.sc} mg/dl`} />
          <InfoCard label="Hemoglobin" value={`${formData.hemo} g/dl`} />
          <InfoCard label="Packed Cell Volume" value={`${formData.pcv} %`} />
        </div>

 
        <h3 className="text-lg font-semibold text-[#16BBB6] mt-6">Medical History</h3>
        <div className="grid grid-cols-2 gap-6">
          <InfoCard label="Diabetes Mellitus" value={formData.dm} />
          <InfoCard label="Coronary Artery Disease" value={formData.cad} />
        </div>
      </div>
    </div>
  );
};


const InfoCard = ({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) => (
  <div className="p-3 flex flex-col bg-[#E9FBFB] border border-[#B2F0EF] rounded-lg">
    <p className="text-sm text-[#16BBB6] font-medium">{label}</p>
    <p className="text-black/70 font-semibold text-lg">{value}</p>
  </div>
);

export default UserInfoCard;