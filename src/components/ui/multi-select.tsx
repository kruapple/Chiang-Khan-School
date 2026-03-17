import React, { useState, useRef, useEffect } from "react";
import { X, ChevronDown } from "lucide-react";

interface MultiSelectProps {
  options: string[];
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
}

export function MultiSelect({ options, value, onChange, placeholder }: MultiSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleAdd = (item: string) => {
    if (item && !value.includes(item)) {
      onChange([...value, item]);
    }
    setIsOpen(false);
  };

  const handleRemove = (itemToRemove: string) => {
    onChange(value.filter((item) => item !== itemToRemove));
  };

  const availableOptions = options.filter((opt) => !value.includes(opt));

  return (
    <div className="relative w-full" ref={containerRef}>
      <div 
        className="flex flex-wrap gap-2 p-2 border rounded-md bg-white min-h-[42px] items-center cursor-pointer justify-between"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex flex-wrap gap-2 flex-1">
          {value.length === 0 && (
            <span className="text-slate-400 text-sm">{placeholder}</span>
          )}
          {value.map((item) => (
            <span key={item} className="flex items-center gap-1 bg-blue-100 text-blue-800 px-2 py-1 rounded-md text-sm">
              {item}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemove(item);
                }}
                className="text-blue-600 hover:text-blue-900"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
        <ChevronDown className="w-4 h-4 text-slate-400" />
      </div>
      
      {isOpen && availableOptions.length > 0 && (
        <div className="absolute z-10 w-full mt-1 bg-white border rounded-md shadow-lg max-h-60 overflow-auto">
          {availableOptions.map((opt) => (
            <div
              key={opt}
              className="px-3 py-2 cursor-pointer hover:bg-slate-100 text-sm"
              onClick={() => handleAdd(opt)}
            >
              {opt}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
