interface InputProps {
  label: string
  placeholder?: string
  name: string
  type?: string
  register: any
  options?: object
}

export default function Input({ label, placeholder, name, type = "text", register, options }: InputProps) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm text-black font-regular">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        {...register(name, options)} // <-- important for RHF
        //@ts-ignore
        step={options?.step || undefined} // <-- forward step to input
        className="bg-white/20 font-semibold rounded-sm py-2 outline px-4"
      
      />
    </div>
  )
}
