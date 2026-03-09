"use client";

import {useState} from "react";

export default function TextAreaOrangeBG({
                                             label,
                                             value,
                                             onChange,
                                             isRequired,
                                             name,
                                             error,
                                             placeholder,
                                             disabled = false,
                                             rows = 4
                                         }) {

    const [isFocused, setIsFocused] = useState(false);
    const [touched, setTouched] = useState(false);

    const hasValue = value !== undefined && value !== null && value !== "";

    // Border style
    let borderClass = "border-text-6";

    if (touched && !hasValue && isRequired) {
        borderClass = "border-text-1";
    }

    if (hasValue || isFocused) {
        borderClass = "border-text-6";
    }

    if (isFocused) {
        borderClass = "border-text-6";
    }

    // Legend style
    let legendClass = "absolute top-2.5";

    if (touched && !hasValue && isRequired) {
        legendClass = "absolute text-text-1 top-2.5 bg-primary-default right-2";
    }

    if (hasValue || isFocused) {
        legendClass =
            "absolute -top-2.5 text-text-6 text-sm bg-primary-default right-2";
    }

    if (isFocused) {
        legendClass =
            "text-text-6 absolute text-sm bg-primary-default right-2 -top-2.5";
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
                <legend className={"px-3 transition-all duration-200 pointer-events-none " + legendClass}>
                    {label}
                </legend>

                <textarea
                    rows={rows}
                    value={value || ""}
                    name={name}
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
                <p className="text-text-1 text-xs mt-1 ml-1">
                    {error}
                </p>
            )}

        </div>
    );
}