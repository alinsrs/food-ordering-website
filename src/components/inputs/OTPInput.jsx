"use client";

import { useRef } from "react";

export default function OTPInput({ length = 6, value = "", onChange }) {
    const inputsRef = useRef([]);

    const handleChange = (e, index) => {
        const val = e.target.value.replace(/\D/g, "");
        if (!val) return;

        const newValue =
            value.substring(0, index) +
            val +
            value.substring(index + 1);

        onChange(newValue);

        // move forward
        if (index < length - 1) {
            inputsRef.current[index + 1].focus();
        }
    };

    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace") {
            e.preventDefault();

            const newValue =
                value.substring(0, index) +
                "" +
                value.substring(index + 1);

            onChange(newValue);

            // move backward if current already empty
            if (!value[index] && index > 0) {
                inputsRef.current[index - 1].focus();
            }
        }
    };

    const handlePaste = (e) => {
        e.preventDefault();

        const pasted = e.clipboardData
            .getData("text")
            .replace(/\D/g, "")
            .slice(0, length);

        onChange(pasted);

        if (inputsRef.current[pasted.length - 1]) {
            inputsRef.current[pasted.length - 1].focus();
        }
    };

    return (
        <div className="flex gap-3 justify-center" dir="ltr">
            {Array.from({ length }).map((_, index) => (
                <input
                    key={index}
                    ref={(el) => (inputsRef.current[index] = el)}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={value[index] || ""}
                    onChange={(e) => handleChange(e, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    onPaste={handlePaste}
                    className="w-12 h-12 text-center border rounded-md text-lg font-semibold focus:outline-none focus:ring-2 focus:ring-secondary-default"
                />
            ))}
        </div>
    );
}