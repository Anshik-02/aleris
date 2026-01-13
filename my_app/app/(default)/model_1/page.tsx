"use client";

import { useForm, SubmitHandler, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { heartSchema, HeartForm } from "@/types";
import { useRouter } from "next/navigation";
import Hero from "@/components/model-1/hero";
import InputsComponent from "@/components/model-1/inputsComponent";
import Footer from "@/components/footer";
import InfoCard from "@/components/model-1/infoCard";

export default function Model1() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<HeartForm>({
    resolver: zodResolver(heartSchema),
  });

  const onSubmit: SubmitHandler<HeartForm> = async (data) => {
    const fullData = {
      formData: data,
      model: "model1",
    };

    // const res = await axios.post("/api/model1",data)

    // const result = res.data.response

    // const reportData = { fromData: data, result}

    sessionStorage.setItem("fullData", JSON.stringify(fullData));

    router.push("/prediction");
  };

  return (
   
    <div className=" h-full flex items-center flex-col  bg-gradient-to-b from-[#ffe6ec] via-white to-[#ffe6ec]">
      <Hero />
      <div className="flex gap-20">
        <InputsComponent />
        <InfoCard type={"hero1"} />
      </div>
      <Footer />
    </div>
  );
}
