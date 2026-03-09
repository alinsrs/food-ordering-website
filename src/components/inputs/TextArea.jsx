"use client";

import {useState} from "react";

export default function TextArea({
                                     label,
                                     value,
                                     name,
                                     onChange,
                                     isRequired,
                                     error,
                                     placeholder,
                                     disabled = false,
                                     rows = 4
                                 }) {

    const [isFocused, setIsFocused] = useState(false);
    const [touched, setTouched] = useState(false);

    const hasValue = value !== undefined && value !== null && value !== "";

    // Border style
    let borderClass = "border-text-5";

    if (touched && !hasValue && isRequired) {
        borderClass = "border-error-1";
    }

    if (hasValue || isFocused) {
        borderClass = "border-text-5";
    }

    if (isFocused) {
        borderClass = "border-primary-default";
    }

    // Legend style
    let legendClass = "absolute top-2.5 ";

    if (touched && !hasValue && isRequired) {
        legendClass = "absolute text-error-1 top-2.5 bg-background-1 right-2";
    }

    if (hasValue || isFocused) {
        legendClass =
            "absolute -top-2.5 text-text-6 text-sm bg-background-1 right-2";
    }

    if (isFocused) {
        legendClass =
            "text-primary-default absolute text-sm bg-background-1 right-2 -top-2.5";
    }

    return (
        <div className="w-full relative min-h-30">

            <fieldset
                className={
                    "rounded-md border-2 min-h-28 transition-all duration-300 relative p-0 " +
                    borderClass +
                    (disabled ? " opacity-60 cursor-not-allowed" : "")
                }
            >
                <legend className={"px-3 transition-all duration-200 pointer-events-none  text-text-6" + legendClass}>
                    {label}
                </legend>

                <textarea
                    rows={rows}
                    name={name}
                    value={value || ""}
                    placeholder={placeholder}
                    disabled={disabled}
                    aria-label={label}

                    onFocus={() => setIsFocused(true)}

                    onBlur={() => {
                        setIsFocused(false);
                        setTouched(true);
                    }}

                    onChange={onChange}

                    className="w-full bg-transparent outline-none text-text-6 px-3 pt-3.5 resize-none"
                />
            </fieldset>

            {error && touched && !hasValue && isRequired && (
                <p className="text-error-1 text-xs mt-1 ml-1">
                    {error}
                </p>
            )}

        </div>
    );
}