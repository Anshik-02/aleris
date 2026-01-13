"use client";
import { Stethoscope } from "lucide-react";
import React from "react";
import Input from "../ui/input1";
import { useForm, SubmitHandler, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { kidneySchema, KidneyForm } from "@/types";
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
  } = useForm<KidneyForm>({
    resolver: zodResolver(kidneySchema),
  });

  const onSubmit: SubmitHandler<KidneyForm> = async (data) => {
    const fullData = { formData: data, model: "model2" };

    sessionStorage.setItem("fullData", JSON.stringify(fullData));
    
    router.push("/prediction2");
  };

  return (
    <div className="mt-20 w-2xl  overflow-y-auto rounded-xl border border-[#16bbb6] bg-white/50 shadow-2xl p-10 flex flex-col gap-8">
      <span className="flex items-center gap-3">
        <div className="w-12 h-12 bg-[#B2F0EF] rounded-xl flex justify-center items-center">
          <Stethoscope className="text-[#16BBB6] w-7 h-7" />
        </div>
        <h3 className="text-3xl font-semibold">Kidney Health Assessment</h3>
      </span>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">

        {/* Personal Information */}
        <fieldset className="border border-[#B2F0EF] rounded-xl p-6">
          <legend className="text-md text-[#16BBB6] font-semibold">Personal Information</legend>
          <div className="flex flex-col md:flex-row gap-6 mt-4">
            <div className="flex-1">
              <Input
                label="Age (years)"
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

        {/* Vital Signs */}
        <fieldset className="border border-[#B2F0EF] rounded-xl p-6">
          <legend className="text-md text-[#16BBB6] font-semibold">Vital Signs & Measurements</legend>
          <div className="flex flex-col md:flex-row gap-6 mt-4">
            <div className="flex-1">
              <Input
                label="Blood Pressure (mm Hg)"
                placeholder="e.g. 120"
                name="bp"
                register={register}
                options={{ valueAsNumber: true, step:"any" }}
                type="number"
              />
              {errors.bp && <p className="text-rose-600 text-sm mt-1">{errors.bp.message}</p>}
            </div>
            <div className="flex-1">
              <Controller
                control={control}
                name="htn"
                render={({ field }) => (
                  <Dropdown
                    label="Hypertension"
                    placeholder="Select"
                    options={["No", "Yes"]}
                    value={field.value}
                    onChange={field.onChange}
                  />
                )}
              />
              {errors.htn && <p className="text-red-500 text-sm mt-1">{errors.htn.message}</p>}
            </div>
          </div>
        </fieldset>

        {/* Urine Test Parameters */}
        <fieldset className="border border-[#B2F0EF] rounded-xl p-6">
          <legend className="text-md text-[#16BBB6] font-semibold">Urine Test Results</legend>
          <div className="flex flex-col md:flex-row gap-6 mt-4">
            <div className="flex-1">
              <Input
                label="Specific Gravity"
                placeholder="e.g. 1.015"
                name="sg"
                register={register}
                options={{ valueAsNumber: true, step: 0.001 }}
                type="number"
              />
              {errors.sg && <p className="text-red-500 text-sm mt-1">{errors.sg.message}</p>}
            </div>
            <div className="flex-1">
              <Input
                label="Albumin (scale 0–5)"
                placeholder="e.g. 2"
                name="al"
                register={register}
                options={{ valueAsNumber: true, step:"any" }}
                type="number"
              />
              {errors.al && <p className="text-red-500 text-sm mt-1">{errors.al.message}</p>}
            </div>
          </div>
        </fieldset>

        {/* Blood Test Parameters */}
        <fieldset className="border border-[#B2F0EF] rounded-xl p-6">
          <legend className="text-md text-[#16BBB6] font-semibold">Blood Test Parameters</legend>
          <div className="flex flex-col md:flex-row gap-6 mt-4">
            <div className="flex-1">
              <Input
                label="Blood Glucose Random (mg/dl)"
                placeholder="e.g. 120"
                name="bgr"
                register={register}
                options={{ valueAsNumber: true, step:"any" }}
                type="number"
              />
              {errors.bgr && <p className="text-red-500 text-sm mt-1">{errors.bgr.message}</p>}
            </div>
            <div className="flex-1">
              <Input
                label="Blood Urea (mg/dl)"
                placeholder="e.g. 45"
                name="bu"
                register={register}
                options={{ valueAsNumber: true,step:"any" }}
                type="number"
              />
              {errors.bu && <p className="text-red-500 text-sm mt-1">{errors.bu.message}</p>}
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-6 mt-4">
            <div className="flex-1">
              <Input
                label="Serum Creatinine (mg/dl)"
                placeholder="e.g. 1.2"
                name="sc"
                register={register}
                options={{ valueAsNumber: true, step:"any" }}
                type="number"
              />
              {errors.sc && <p className="text-red-500 text-sm mt-1">{errors.sc.message}</p>}
            </div>
            <div className="flex-1">
              <Input
                label="Hemoglobin (g/dl)"
                placeholder="e.g. 13.4"
                name="hemo"
                register={register}
                options={{ valueAsNumber: true, step:"any" }}
                type="number"
              />
              {errors.hemo && <p className="text-red-500 text-sm mt-1">{errors.hemo.message}</p>}
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-6 mt-4">
            <div className="flex-1">
              <Input
                label="Packed Cell Volume (%)"
                placeholder="e.g. 40"
                name="pcv"
                register={register}
                options={{ valueAsNumber: true, step:"any" }}
                type="number"
              />
              {errors.pcv && <p className="text-red-500 text-sm mt-1">{errors.pcv.message}</p>}
            </div>
            <div className="flex-1">
              <Controller
                control={control}
                name="dm"
                render={({ field }) => (
                  <Dropdown
                    label="Diabetes Mellitus"
                    placeholder="Select"
                    options={["No", "Yes"]}
                    value={field.value}
                    onChange={field.onChange}
                  />
                )}
              />
              {errors.dm && <p className="text-red-500 text-sm mt-1">{errors.dm.message}</p>}
            </div>
          </div>
        </fieldset>

        {/* Medical History */}
        <fieldset className="border border-[#B2F0EF] rounded-xl p-6">
          <legend className="text-md text-[#16BBB6] font-semibold">Medical History</legend>
          <Controller
            control={control}
            name="cad"
            render={({ field }) => (
              <Dropdown
                label="Coronary Artery Disease"
                placeholder="Select"
                options={["No", "Yes"]}
                value={field.value}
                onChange={field.onChange}
              />
            )}
          />
          {errors.cad && <p className="text-red-500 text-sm mt-1">{errors.cad.message}</p>}
        </fieldset>

        <Button className="bg-gradient-to-r from-[#007F7F] to-[#00C26A] cursor-pointer py-6 text-lg hover:brightness-90 shadow-lg mt-4">
          Get AI Consultation
        </Button>
      </form>
    </div>
  );
};

export default InputsComponent;
