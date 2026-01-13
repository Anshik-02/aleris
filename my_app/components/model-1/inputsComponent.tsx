"use client";
import { Stethoscope } from "lucide-react";
import React from "react";
import Input from "../ui/input1";
import { useForm, SubmitHandler, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { heartSchema, HeartForm } from "@/types";
import { useRouter } from "next/navigation";
import Dropdown from "../ui/select1";
import { Button } from "../ui/button";
const InputsComponent = () => {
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

    console.log(fullData)

    // const res = await axios.post("/api/model1",data)

    // const result = res.data.response

    // const reportData = { fromData: data, result}

    sessionStorage.setItem("fullData", JSON.stringify(fullData));

    router.push("/prediction");
  };

  return (
<div className="mt-20 w-2xl  overflow-y-auto rounded-xl border border-rose-400 bg-white/50 shadow-2xl p-10 flex flex-col gap-8">
  <span className="flex items-center gap-3">
    <div className="w-12 h-12 bg-rose-100 rounded-xl flex justify-center items-center">
      <Stethoscope className="text-rose-400 w-7 h-7" />
    </div>
    <h3 className="text-3xl font-semibold">Health Assessment Form</h3>
  </span>

  <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">

    <fieldset className="border border-rose-200 rounded-xl p-6">
      <legend className="text-md text-[#EE4B48] font-semibold">Personal Information</legend>
      <div className="flex flex-col md:flex-row gap-6 mt-4">

        <div className="flex-1">
          <Input
            label="Age"
            placeholder="e.g. 36"
            name="age"
            register={register}
            options={{ valueAsNumber: true }}
            type="number"
          />
          {errors.age && <p className="text-rose-600 text-sm mt-1">{errors.age.message}</p>}
        </div>

        <div className="flex-1">
          <Controller
            control={control}
            name="sex"
            render={({ field }) => (
              <Dropdown
                label="Gender"
                placeholder="Select gender"
                options={["Male", "Female"]}
                value={field.value}
                onChange={field.onChange}
              />
            )}
          />
          {errors.sex && <p className="text-red-500 text-sm mt-1">{errors.sex.message}</p>}
        </div>

      </div>
    </fieldset>

    <fieldset className="border border-rose-200 rounded-xl p-6">
      <legend className="text-md text-[#EE4B48] font-semibold">Vital Signs & Measurements</legend>

      <div className="flex flex-col md:flex-row gap-6 mt-4">

        <div className="flex-1">
          <Input
            label="Resting BP (mm Hg)"
            placeholder="e.g. 150"
            name="trestbps"
            register={register}
            options={{ valueAsNumber: true }}
            type="number"
          />
          {errors.trestbps && <p className="text-rose-600 text-sm mt-1">{errors.trestbps.message}</p>}
        </div>

        <div className="flex-1">
          <Input
            label="Cholesterol (mg/dl)"
            placeholder="e.g. 240"
            name="chol"
            register={register}
            options={{ valueAsNumber: true }}
            type="number"
          />
          {errors.chol && <p className="text-red-500 text-sm mt-1">{errors.chol.message}</p>}
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6 mt-4">

        <div className="flex-1">
          <Input
            label="Max Heart Rate"
            placeholder="e.g. 150"
            name="thalch"
            register={register}
            options={{ valueAsNumber: true }}
            type="number"
          />
          {errors.thalch && <p className="text-red-500 text-sm mt-1">{errors.thalch.message}</p>}
        </div>

        <div className="flex-1">
          <Input
            label="ST Depression (oldpeak)"
            placeholder="e.g. 2.3"
            name="oldpeak"
            register={register}
            options={{ valueAsNumber: true, step: 0.1 }}
            type="number"
          />
          {errors.oldpeak && <p className="text-red-500 text-sm mt-1">{errors.oldpeak.message}</p>}
        </div>

      </div>
    </fieldset>


    <fieldset className="border border-rose-200 rounded-xl p-6">
      <legend className="text-md text-[#EE4B48] font-semibold">Clinical Indicators</legend>

      <div className="flex flex-col md:flex-row gap-6 mt-4">

        <div className="flex-1">
          <Controller
            control={control}
            name="cp"
            render={({ field }) => (
              <Dropdown
                label="Chest Pain Type"
                placeholder="Select type"
                options={[
                  "typical angina",
                  "atypical angina",
                  "non-anginal pain",
                  "asymptomatic",
                ]}
                value={field.value}
                onChange={field.onChange}
              />
            )}
          />
          {errors.cp && <p className="text-red-500 text-sm mt-1">{errors.cp.message}</p>}
        </div>

        <div className="flex-1">
          <Controller
            control={control}
            name="fbs"
            render={({ field }) => (
              <Dropdown
                label="Fasting Blood Sugar > 120"
                placeholder="Select"
                options={["TRUE", "FALSE"]}
                value={field.value}
                onChange={field.onChange}
              />
            )}
          />
          {errors.fbs && <p className="text-red-500 text-sm mt-1">{errors.fbs.message}</p>}
        </div>

      </div>

      <div className="flex flex-col md:flex-row gap-6 mt-4">

        <div className="flex-1">
          <Controller
            control={control}
            name="restecg"
            render={({ field }) => (
              <Dropdown
                label="Resting ECG"
                placeholder="Select"
                options={["normal", "st-t abnormality", "lv hypertrophy"]}
                value={field.value}
                onChange={field.onChange}
              />
            )}
          />
          {errors.restecg && <p className="text-red-500 text-sm mt-1">{errors.restecg.message}</p>}
        </div>

        <div className="flex-1">
          <Controller
            control={control}
            name="exang"
            render={({ field }) => (
              <Dropdown
                label="Exercise Induced Angina"
                placeholder="Select"
                options={["TRUE", "FALSE"]}
                value={field.value}
                onChange={field.onChange}
              />
            )}
          />
          {errors.exang && <p className="text-red-500 text-sm mt-1">{errors.exang.message}</p>}
        </div>

      </div>

      <div className="flex flex-col md:flex-row gap-6 mt-4">

        <div className="flex-1">
          <Controller
            control={control}
            name="slope"
            render={({ field }) => (
              <Dropdown
                label="Slope"
                placeholder="Select"
                options={["upsloping", "flat", "downsloping"]}
                value={field.value}
                onChange={field.onChange}
              />
            )}
          />
          {errors.slope && <p className="text-red-500 text-sm mt-1">{errors.slope.message}</p>}
        </div>

        <div className="flex-1">
          <Input
            label="CA (0–3)"
            placeholder="e.g. 0"
            name="ca"
            register={register}
            options={{ valueAsNumber: true }}
            type="number"
          />
          {errors.ca && <p className="text-red-500 text-sm mt-1">{errors.ca.message}</p>}
        </div>

      </div>

      <div className="flex flex-col md:flex-row gap-6 mt-4">

        <div className="flex-1">
          <Controller
            control={control}
            name="thal"
            render={({ field }) => (
              <Dropdown
                label="Thal"
                placeholder="Select"
                options={["normal", "fixed defect", "reversible defect"]}
                value={field.value}
                onChange={field.onChange}
              />
            )}
          />
          {errors.thal && <p className="text-red-500 text-sm mt-1">{errors.thal.message}</p>}
        </div>
        
      </div>
    </fieldset>

    <Button type="submit" className="bg-gradient-to-r from-red-500 to-rose-400 cursor-pointer py-6 text-lg hover:brightness-90 shadow-lg mt-4">
      Get Consultation
    </Button>

  </form>
</div>

  );
};

export default InputsComponent;
