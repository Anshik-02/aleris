"use client";

import { Star, Heart,AlertCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import axios from "axios";

import Link from "next/link";

export default function ModelResult({type}: {type:string}) {
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);


  useEffect(() => {

    let isMounted = true;
    let timer:ReturnType<typeof setTimeout>;

    const fetchPrediction = async () => {

      try {
        const storedData = sessionStorage.getItem("fullData");

        if(!storedData) {
          console.error("No fullData found in session storage");
          setLoading(false);
          return;
        }

        const { formData, model } = JSON.parse(storedData);

        const endpoint = `/api/${model}`

        const response = await axios.post(endpoint,formData);
        

        console.log(response)

        const { prediction,probability,advice } = response.data.response;

        const fullData = {
          formData,
          model,
          prediction,
          probability,
          advice
        }

        sessionStorage.setItem("fullData",JSON.stringify(fullData))

        timer = setTimeout(() => {
        
        if(isMounted) {
          setResult({ prediction, probability, advice });
          setLoading(false);
          console.log(result)
        }
        }, 2500);


      } catch(error) {
        console.error("Error fetching prediction:",error);
      }
    }

    fetchPrediction();

    return() => {
      isMounted = false;
      clearTimeout(timer)
    }

    
  }, []);

  return (
    <div className={cn("w-3xl mt-20  bg-[#FFF1F2] border border-rose-100 shadow-2xl rounded-xl p-7 flex flex-col gap-6 mx-auto",type==="kidney" && "bg-[#E9FBFB] border-[#B2F0EF]")}>
  
      <div className="flex items-center gap-4">
        <div className={cn("w-12 h-12 bg-rose-400 rounded-xl flex justify-center items-center",type==="kidney" && "bg-[#22c0c0] border-[#B2F0EF]")}>
          <Star className="text-white" />
        </div>
        <span className="flex flex-col">
          <h3 className="text-2xl font-semibold">AI Health Assessment</h3>
          <p className="font-light">Personalized insights powered by Ollama</p>
        </span>
      </div>

      <div className={cn("rounded-xl p-6 bg-white/50 text-rose-400 space-y-6 border-rose-100 border shadow-xl flex items-center justify-center min-h-[220px]",type==="kidney" && "bg-[#E9FBFB] border-[#B2F0EF]")}>
        {loading ? (
          <div>
            <motion.div
              animate={{ scale: [1, 1.25, 1] }}
              transition={{
                duration: 1,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="flex flex-col items-center gap-3"
            >
              <p className={cn("text-rose-400 font-medium", type ==="kidney" && "text-[#9fd1d0]")}>Analyzing your data...</p>
              
            </motion.div>
            <p className="text-black text-sm">This may take a while ...</p>
          </div>

          
        ) : error ? (
          <p className="text-red-500 font-medium">{error}</p>
        ) : result ? (
          <div className="w-full space-y-5">
            {result.prediction === 0 ? (
              <div className="flex justify-between items-center p-4 px-[5%] rounded-md bg-green-300/20 w-full">
                <div>
                  <p className="text-xs text-gray-500">DIAGNOSIS</p>
                  <p className="text-2xl font-semibold text-green-500">
                    Healthy
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Risk Percentage</p>
                  <p className="text-2xl font-medium">{result.probability}</p>
                </div>
              </div>
            ) : (
              <div className="flex justify-between items-center p-4 px-[5%] rounded-md bg-red-300/20 w-full">
                <div>
                  <p className="text-xs text-gray-500">DIAGNOSIS</p>
                  <p className="text-2xl font-semibold text-red-500">At Risk</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Risk Percentage</p>
                  <p className="text-2xl font-medium">{result.probability}%</p>
                </div>
              </div>
            )}
            <p className="text-gray-700 leading-relaxed text-justify">{result.advice}</p>

          </div>
          
        ) : null}
      </div>

      <div className = {cn("rounded-md p-3 border flex gap-2 items-center border-black")}>
          <AlertCircle className="w-4 h-4 text-black flex-shrink-0 mt-0.5" />
        <p>This a non-diagnosis report based on the statistical data</p>
      </div> 

      {!loading && !error && result && (
        <div className="flex justify-between px-[15%]">
          <Link href={type == "heart" ? "/report1" : "/report2"}>
            <button className={cn("px-6 py-2 rounded-full bg-white border border-rose-400 hover:bg-white/60 text-rose-500 font-medium cursor-pointer transition-all",type==="kidney" && "text-black border-[#B2F0EF]")}>
              View As Report
            </button>
          </Link>

          <Link href={type === "heart" ? "/model_1" : "/model_2" }>
              <button className={cn("px-6 py-2 rounded-full bg-white border border-rose-400 hover:bg-white/60 text-rose-500 font-medium cursor-pointer transition-all",type==="kidney" && "text-black border-[#B2F0EF]")}>
              New Analysis
            </button>
          </Link>
        </div>
      )}
    </div>
  );
}
