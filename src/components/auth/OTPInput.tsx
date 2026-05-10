"use client";

import React, { useRef, useState, KeyboardEvent, ClipboardEvent } from "react";
import { cn } from "@/lib/utils";

interface OTPInputProps {
  length?: number;
  value: string;
  onChange: (value: string) => void;
  onComplete?: (value: string) => void;
  isError?: boolean;
}

export function OTPInput({
  length = 6,
  value,
  onChange,
  onComplete,
  isError = false,
}: OTPInputProps) {
  const [activeInput, setActiveInput] = useState(0);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const val = e.target.value;
    if (!/^[0-9]*$/.test(val)) return;

    const newValue = value.split("");
    // Take only the last character if they typed multiple
    newValue[index] = val.substring(val.length - 1);
    const combined = newValue.join("");
    onChange(combined);

    if (val !== "") {
      if (index < length - 1) {
        inputRefs.current[index + 1]?.focus();
      } else if (combined.length === length) {
        onComplete?.(combined);
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace" && !value[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, length).replace(/[^0-9]/g, "");
    if (pastedData) {
      onChange(pastedData);
      if (pastedData.length === length) {
        onComplete?.(pastedData);
        inputRefs.current[length - 1]?.focus();
      } else {
        inputRefs.current[pastedData.length]?.focus();
      }
    }
  };

  return (
    <div className="flex justify-center gap-2 sm:gap-3">
      {Array.from({ length }).map((_, index) => (
        <input
          key={index}
          ref={(el) => {
            inputRefs.current[index] = el;
          }}
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={2}
          value={value[index] || ""}
          onChange={(e) => handleChange(e, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          onPaste={handlePaste}
          onFocus={() => setActiveInput(index)}
          className={cn(
            "w-10 h-12 sm:w-12 sm:h-14 text-center text-xl font-mono font-semibold rounded-xl border-2 transition-all outline-none",
            isError
              ? "border-destructive text-destructive animate-shake"
              : activeInput === index
              ? "border-kumkum ring-2 ring-kumkum/20 text-kumkum"
              : "border-gray-200 text-foreground hover:border-kumkum/50"
          )}
        />
      ))}
    </div>
  );
}
