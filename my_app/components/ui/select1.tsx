"use client";
import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";

interface DropdownProps {
  options: string[];
  placeholder?: string;
  value?: string | null;
  onChange: (value: string) => void; 
  label: string;
}

export default function Dropdown({
  options,
  placeholder = "Select an option",
  value,
  onChange,
  label,
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleSelect = (option: string) => {
    onChange(option); 
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} className="relative flex flex-col gap-1 ">
      <label className="text-sm text-black font-regular">{label}</label>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex w-66 items-center justify-between   rounded-sm px-4 py-2 outline"
      >
        {value || placeholder}
        <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div className="absolute left-0 top-full z-30 mt-2 w-full bg-white rounded-md shadow-lg">
          <ul className="overflow-y-auto rounded-sm flex flex-col gap-1 p-1">
            {options.map((option, idx) => (
              <li
                key={idx}
                onClick={() => handleSelect(option)}
                className={`cursor-pointer rounded-md px-3 py-2 text-sm hover:bg-white/30 ${
                  value === option ? "bg-white/50 font-medium" : ""
                }`}
              >
                {option}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
