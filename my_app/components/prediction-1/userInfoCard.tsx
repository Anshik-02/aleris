"use client";
import { User } from "lucide-react";
import React, { useEffect, useState } from "react";

interface HeartFormData {
  age: number;
  sex: string;
  cp: string;
  trestbps: number;
  chol: number;
  fbs: string;
  restecg: string;
  thalch: number;
  exang: string;
  oldpeak: number;
  slope: string;
  ca: number;
  thal: string;
}

const UserInfoCard = () => {
  const [formData, setFormData] = useState<HeartFormData | null>(null);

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
      <div className="mt-20 text-center text-gray-500">No data found.</div>
    );
  }

  return (
<div className="w-3xl mt-20 bg-[#FFF1F2] border border-rose-100 shadow-2xl  rounded-xl p-7 flex flex-col gap-6">

  <div className="flex items-center gap-4">
    <div className="w-12 h-12 bg-rose-400 rounded-xl flex justify-center items-center">
      <User className="text-white" />
    </div>
    <span className="flex flex-col">
      <h3 className="text-2xl font-semibold">Your Information</h3>
      <p className="font-light">Health data you submitted</p>
    </span>
  </div>


  <div className="rounded-xl p-6 bg-white/50 text-rose-400 space-y-6 border-rose-100 border shadow-xl">
    <div>
      <h3 className="text-lg text-rose-400 font-semibold mb-4">Personal Info</h3>
      <div className="flex flex-wrap gap-6">
        <div className="flex-1 p-2 flex flex-col bg-[#FFF1F2] border border-rose-100 rounded-lg">
          <p className="text-sm text-rose-500 font-regular">Age</p>
          <p className="text-black/60 font-semibold text-xl">{formData.age} years</p>
        </div>
        <div className="flex-1 p-2 flex flex-col bg-[#FFF1F2] border border-rose-100 rounded-lg">
          <p className="text-sm text-rose-500 font-regular">Gender</p>
          <p className="text-black/60 font-semibold text-xl">{formData.sex}</p>
        </div>
      </div>
    </div>


    <div>
      <h3 className="text-lg text-rose-400 font-semibold mb-4">
        Vital Signs & Measurements
      </h3>
      <div className="grid grid-cols-2 gap-6">
        <div className="p-2 flex flex-col bg-[#FFF1F2] border border-rose-100  rounded-lg">
          <p className="text-sm text-rose-500 font-regular">Resting BP</p>
          <p className="text-black/60 font-semibold text-xl">{formData.trestbps} mm Hg</p>
        </div>
        <div className="p-2 flex flex-col bg-[#FFF1F2] border border-rose-100 rounded-lg">
          <p className="text-sm text-rose-500 font-regular">Cholesterol</p>
          <p className="text-black/60 font-semibold text-xl">{formData.chol} mg/dl</p>
        </div>
        <div className="p-2 flex flex-col bg-[#FFF1F2] border border-rose-100 rounded-lg">
          <p className="text-sm text-rose-500 font-regular">Max Heart Rate</p>
          <p className="text-black/60 font-semibold text-xl">{formData.thalch}</p>
        </div>
        <div className="p-2 flex flex-col bg-[#FFF1F2] border border-rose-100 rounded-lg">
          <p className="text-sm text-rose-500 font-regular">ST Depression (oldpeak)</p>
          <p className="text-black/60 font-semibold text-xl">{formData.oldpeak}</p>
        </div>
      </div>
</div>


<div>
  <h3 className="text-lg text-rose-400 font-semibold mb-4">Clinical Indicators</h3>
  <div className="grid grid-cols-2 gap-6">
    <div className="p-2 flex flex-col bg-[#FFF1F2] border border-rose-100 rounded-lg">
      <p className="text-sm text-rose-500 font-regular">Chest Pain Type</p>
      <p className="text-black/60 font-semibold text-xl">{formData.cp}</p>
    </div>
    <div className="p-2 flex flex-col bg-[#FFF1F2] border border-rose-100 rounded-lg">
      <p className="text-sm text-rose-500 font-regular">Fasting Blood Sugar &gt;120</p>
      <p className="text-black/60 font-semibold text-xl">{formData.fbs}</p>
    </div>
    <div className="p-2 flex flex-col bg-[#FFF1F2] border border-rose-100 rounded-lg">
      <p className="text-sm text-rose-500 font-regular">Resting ECG</p>
      <p className="text-black/60 font-semibold text-xl">{formData.restecg}</p>
    </div>
    <div className="p-2 flex flex-col bg-[#FFF1F2] border border-rose-100 rounded-lg">
      <p className="text-sm text-rose-500 font-regular">Exercise Induced Angina</p>
      <p className="text-black/60 font-semibold text-xl">{formData.exang}</p>
    </div>
    <div className="p-2 flex flex-col bg-[#FFF1F2] border border-rose-100 rounded-lg">
      <p className="text-sm text-rose-500 font-regular">Slope</p>
      <p className="text-black/60 font-semibold text-xl">{formData.slope}</p>
    </div>
    <div className="p-2 flex flex-col bg-[#FFF1F2] border border-rose-100 rounded-lg">
      <p className="text-sm text-rose-500 font-regular">CA (0–3)</p>
      <p className="text-black/60 font-semibold text-xl">{formData.ca}</p>
    </div>
    <div className="p-2 flex flex-col bg-[#FFF1F2] border border-rose-100 rounded-lg">
      <p className="text-sm text-rose-500 font-regular">Thal</p>
      <p className="text-black/60 font-semibold text-xl">{formData.thal}</p>
    </div>
  </div>
</div>
    </div>
  </div>
  );
};

export default UserInfoCard;
