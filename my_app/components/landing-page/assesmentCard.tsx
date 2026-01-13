import { InfoIcon, Pill, Plane, PlusIcon } from "lucide-react";
import React from "react";
import { Button } from "../ui/button";

import Link from "next/link";


const AssesmentCard = () => {
  return (
    <div className="mt-20 w-4xl  h-full rounded-2xl text-start flex flex-col items-center shadow-xl border mb-30">
      <div className="bg-gradient-to-r from-red-500 to-rose-400 rounded-tl-xl rounded-tr-xl w-full p-8">
        <h3 className="text-3xl font-semibold text-white">Health assessment</h3>
        <p className="text-xl font-light text-white">
          Describe your symptoms or conditions
        </p>
      </div>
      <div className=" text-wrap p-8 text-xl text-zinc-500">
        Your body is your most valuable asset, and understanding its health
        shouldn’t be complicated. With our AI-powered tool, you can get a
        personalized full-body health assessment in just a few minutes. Click
        below to take a quick, accurate health check and take the first step
        toward a healthier, happier you.
        <div className="p-4 border border-blue-600 rounded-lg mt-8 text-blue-600 font-medium text-sm flex  items-center gap-3">
          <InfoIcon className="text-blue-600" /> If you're experiencing a
          medical emergency, please call emergency services immediately.
        </div>
        <div className="mt-8 flex flex-col md:flex-row gap-6 justify-start md:justify-between items-center ">
          <Link href={"/model_1"}>
              <Button className="bg-gradient-to-r cursor-pointer from-red-500 to-rose-400 text-white font-semibold text-xl px-8 py-5 rounded-xl shadow-lg hover:scale-105 hover:shadow-2xl transition-all duration-300 flex items-center gap-3">
              <Pill className="w-6 h-6" />
              Get Assessment
            </Button>
          </Link>

          <Button className="bg-white cursor-pointer border border-gray-300 text-gray-800 font-medium rounded-xl px-6 py-4 flex items-center gap-3 hover:shadow-md hover:bg-gray-50 transition-all duration-200">
            <svg
              className="h-6 w-6"
              viewBox="0 0 262 262"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="xMidYMid"
              fill="none"
            >
              <g>
                <path
                  d="M255.878 133.451c0-10.734-.871-18.567-2.756-26.69H130.55v48.448h71.947c-1.45 12.04-9.283 30.172-26.69 42.356l-.244 1.622 38.755 30.023 2.685.268c24.659-22.774 38.875-56.282 38.875-96.027"
                  fill="#4285F4"
                ></path>
                <path
                  d="M130.55 261.1c35.248 0 64.839-11.605 86.453-31.622l-41.196-31.913c-11.024 7.688-25.82 13.055-45.257 13.055-34.523 0-63.824-22.773-74.269-54.25l-1.531.13-40.298 31.187-.527 1.465C35.393 231.798 79.49 261.1 130.55 261.1"
                  fill="#34A853"
                ></path>
                <path
                  d="M56.281 156.37c-2.756-8.123-4.351-16.827-4.351-25.82 0-8.994 1.595-17.697 4.206-25.82l-.073-1.73L15.26 71.312l-1.335.635C5.077 89.644 0 109.517 0 130.55s5.077 40.905 13.925 58.602l42.356-32.782"
                  fill="#FBBC05"
                ></path>
                <path
                  d="M130.55 50.479c24.514 0 41.05 10.589 50.479 19.438l36.844-35.974C195.245 12.91 165.798 0 130.55 0 79.49 0 35.393 29.301 13.925 71.947l42.211 32.783c10.59-31.477 39.891-54.251 74.414-54.251"
                  fill="#EB4335"
                ></path>
              </g>
            </svg>
            Sign in with Google
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AssesmentCard;
