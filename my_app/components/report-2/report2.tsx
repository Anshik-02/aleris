"use client";

import { cn } from "@/lib/utils";
import { StethoscopeIcon,User,Activity,FileText,Download,ArrowUpLeft  } from "lucide-react";
import React, { useEffect, useState, useRef } from "react";
import html2canvas from "html2canvas-pro"
import jsPDF from "jspdf"

import Link from "next/link";

const Report2 = () => {

  const [ data,setData ] = useState<any>(null)
  const [downloading, setDownloading] = useState(false);
  const reportRef = useRef<HTMLDivElement>(null)

  useEffect(() => {

    const fullData = sessionStorage.getItem("fullData")

    if(fullData) {
      try{
        const parsed = JSON.parse(fullData)
        setData(parsed)
      } catch (err) {
        console.error("Failed to parse session data:", err);
      }
    }
     
  },[])

  if(!data) {
    return (
      <div className="flex justify-center items-center">
        Loading your report
      </div>
    )
  }

  const handleDownload = async () => {
    if (!reportRef.current) return;

    setDownloading(true);
    

    try {
      const canvas = await html2canvas(reportRef.current, {
        scale: 3,
        useCORS: true,
        logging: false,
        backgroundColor: "#ffffff",
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      const imgX = (pdfWidth - imgWidth * ratio) / 2;
      const imgY = 0;

      pdf.addImage(
        imgData,
        "PNG",
        imgX,
        imgY,
        imgWidth * ratio,
        imgHeight * ratio
      );

      // const fileName = `aleris_${type}_report_${new Date().toISOString().split("T")[0]}.pdf`;
      pdf.save("Medical_report");
    } catch (error) {
      console.error("Error generating PDF:", error);
    } finally {
      setDownloading(false);
    }
  };


  return (
    <div className="mb-10">

      <div className="w-full">
        <div className="flex gap-10 items-center justify-between">
            <h1 className="text-3xl text-gray-800 font-semibold">Medical Report</h1>
            <div onClick={handleDownload} className="flex gap-2 px-6 py-3 bg-[#16BBB6] text-white rounded-lg hover:bg-[#129a96] transition-all font-medium shadow-lg cursor-pointer">
                <Download className="w-5 h-5"/>
                <p className="font-semibold">{downloading ? "Generating PDF..." : "Download PDF"}</p>
            </div>
        </div>
      </div>

      <div ref={reportRef} className="mt-10 mb-10 p-10 border rounded-md shadow-lg flex flex-col gap-5">
        <div className="border-b-2 pb-4">
          <div className="flex flex-col  gap-10">

            <div className="flex justify-between items-center border-b-4 border-[#16BBB6] pb-5">
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <StethoscopeIcon className="text-[#16BBB6] "/>
                  <h1 className="text-4xl font-bold">Aleris Health Report</h1>
                </div>
                <p className=" font-light">Heart Health Analysis</p>
              </div>

            </div>

            <div className="flex justify-between ">

              <div className="w-[48%] bg-[#E9FBFB] rounded-lg  border-l-4 border-[#16BBB6] p-6 flex flex-col gap-5" >

                <div className="flex gap-1 items-center pb-2">
                  <User className="text-[#16BBB6]"/>
                  <h1 className="text-lg font-semibold">Patient Information</h1>
                </div>

                <div className="flex justify-between border-b-1 pb-1 text-sm">
                  <p className="">Age</p>
                  <p className="font-semibold">{data.formData.age}</p>
                </div>

                <div className="flex justify-between text-sm">
                  <p className="">Gender</p>
                  <p className="font-semibold">{data.formData.sex}</p>
                </div>
              </div>

              <div className={cn("w-[48%] rounded-lg  border-l-4  p-6 flex flex-col gap-5",data.prediction === 0  ? "bg-green-50 border-green-500" : "bg-red-50 border-red-500")}>

                <div className="flex gap-1 items-center pb-2">
                  <Activity/>
                  <h1 className="text-lg font-semibold">Diagonosis Summary</h1>
                </div>

                <div className="flex justify-between border-b-1 pb-1 text-sm">
                  <p>Status</p>
                  <p className={cn(" font-semibold", data.prediction === 0 ? "text-green-500" : "text-red-500",)}>{(data.prediction) === 0 ? "Healthy" : "At Risk" }</p>
                </div>

                <div className="flex justify-between text-sm">
                  <p>Risk Level</p>
                  <p className="font-semibold">{data.probability}</p>
                </div>
                
              </div>

            </div>

            <div className="rounded-lg p-6 flex flex-col gap-3 bg-gray-50">

              <h1 className="font-semibold">Vitals Signs & Mesurements</h1>

              <div className="grid grid-cols-2 gap-x-5 gap-y-3 text-sm">

                <div className="flex justify-between border-b pb-1 px-5">
                  <p>Blood Pressure</p>
                  <p className="font-semibold">{data.formData.bp} mm Hg</p>
                </div>
                <div className="flex justify-between border-b pb-1 px-5">
                  <p>Hypertension</p>
                  <p className="font-semibold">{data.formData.htn} </p>
                </div>
                <div className="flex justify-between border-b pb-1 px-5">
                  <p>Specific Gravity</p>
                  <p className="font-semibold">{data.formData.sg.toString()}</p>
                </div>
                
              </div>

            </div>

            <div className="rounded-lg p-6 flex flex-col gap-3 bg-gray-50">

              <h1 className="font-semibold">Blood Test Parameters</h1>

              <div className="grid grid-cols-2 gap-x-5 gap-y-3 text-sm">

                <div className="flex justify-between border-b pb-1 px-5">
                  <p>Blood Glucose Random</p>
                  <p className="font-semibold">{data.formData.bgr} mg/dl</p>
                </div>
                <div className="flex justify-between border-b pb-1 px-5">
                  <p>Blood Urea</p>
                  <p className="font-semibold">{data.formData.bu} mg/dl</p>
                </div>
                <div className="flex justify-between border-b pb-1 px-5">
                  <p>Serum Creatinine</p>
                  <p className="font-semibold">{data.formData.sc} mg/dl</p>
                </div>
                <div className="flex justify-between border-b pb-1 px-5">
                  <p>Hemoglobin</p>
                  <p className="font-semibold">{data.formData.hemo} g/dl</p>
                </div>
                <div className="flex justify-between border-b pb-1 px-5">
                  <p>Packed Cell Volume</p>
                  <p className="font-semibold">{data.formData.pcv} %</p>
                </div>
                
              </div>

            </div>

            <div className="rounded-lg p-6 flex flex-col gap-3 bg-gray-50">

              <h1 className="font-semibold">Medical History</h1>

              <div className="grid grid-cols-2 gap-x-5 gap-y-3 text-sm">

                <div className="flex justify-between border-b pb-1 px-5">
                  <p>Diabetes Mellitus</p>
                  <p className="font-semibold">{data.formData.dm} </p>
                </div>
                <div className="flex justify-between border-b pb-1 px-5">
                  <p>Coronary Artery Disease</p>
                  <p className="font-semibold">{data.formData.cad} </p>
                </div>
                

              </div>
              
            </div>

            <div className="rounded-lg bg-blue-50 border-l-4 border-blue-500 p-6 flex flex-col gap-3">
              <div className="flex gap-2">
                <FileText className="text-blue-600"/>
                <h1 className="font-semibold">Ollama Reccomendations</h1>
              </div>
              <p className="text-justify leading-relaxed">
                {data.advice}
              </p>
            </div>


          </div>

          
        </div>

        <div className="text-sm bg-yellow-50 p-6 rounded-lg ">
          <p><strong>Disclaimer:</strong>This is a non-diagnostic report based on statistical data and AI analysis. This report should not be used as a substitute for professional medical advice, diagnosis, or treatment. Always consult with a qualified healthcare provider regarding any medical concerns.</p>
        </div>

        <div className="flex flex-col items-center text-sm">
          <p className="font-semibold">Generated by Aleris Health Assessment System</p>
          <p className="font-light">Powered by Advanced Machine Learning Models</p>
        </div>
      </div>

      <div className="flex justify-end">
        <Link href = {"/"}>
          <div className="flex w-[200px] gap-2 px-6 py-3 bg-[#16BBB6] text-white rounded-lg hover:bg-[#129a96] transition-all font-medium shadow-lg cursor-pointer  ">
            <ArrowUpLeft/>
            <p>Back to Aleris</p>
          </div>
        </Link>
      </div>
    </div>
  )
}


export default Report2;