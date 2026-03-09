// type of declare :
//
//     <TextInput label="Name"
//                value={name}
//                onChange={(e) => setName(e.target.value)}
//                error="error description"></TextInput>


"use client";

import {useState} from "react";

export default function TextInputOrangeBG({
                                              label,
                                              value,
                                              onChange,
                                              name,
                                              isRequired,
                                              type = "text",
                                              error,
                                              placeholder,
                                              disabled = false,
                                          }) {
    const [isFocused, setIsFocused] = useState(false);
    const [touched, setTouched] = useState(false);

    const hasValue = value !== undefined && value !== null && value !== "";

    // filedSet style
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


    // legend style
    let legendClass = "absolute top-2.5 right-2 md:right-1 lg:right-2";
    if (touched && !hasValue && isRequired) {
        legendClass = "absolute text-text-1 border-text-1 top-2.5 bg-primary-default right-2 md:right-1 lg:right-2";
    }
    if (hasValue || isFocused) {
        legendClass = "absolute -top-4 text-text-6 text-sm bg-primary-default right-2 md:right-1 lg:right-2";
    }
    if (isFocused) {
        legendClass = "text-text-6 absolute text-sm bg-primary-default right-2 md:right-1 lg:right-2 -top-4";
    }


    return (
        <div className="w-full relative min-h-12">
            <fieldset
                className={
                    "rounded-md border-2 min-h-12 h-12 group p-0 transition-all duration-300 relative " +
                    borderClass +
                    (disabled ? " opacity-60 cursor-not-allowed" : "")
                }
            >
                <legend
                    className={
                        "px-3 text-sm sm:text-xs md:text-sm lg:text-lg transition-all duration-200 pointer-events-none " +
                        legendClass
                    }
                >
                    {label}
                </legend>

                <input
                    type={type}
                    value={value || ""}
                    placeholder={placeholder}
                    name={name}
                    disabled={disabled}
                    aria-label={label}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => {
                        setIsFocused(false);
                        setTouched(true);
                    }}
                    onChange={onChange}
                    className="w-full bg-transparent max-h-11 outline-none h-11 text-text-6 px-3"
                />
            </fieldset>


            {/*here we can add validation later / instead of !hasValue*/}
            {error && touched && !hasValue && isRequired && (
                <p className="text-text-1 text-xs mt-1 ml-1">
                    {error}
                </p>
            )}
        </div>
    );
}