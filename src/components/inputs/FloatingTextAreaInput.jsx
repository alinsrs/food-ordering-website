"use client";

import {useEffect, useState} from "react";

// this component receive some important props
// error : description for error in required inputs
// isBgOrange : in orange sections error color(red) doesnt shown so we use black instead
// isRequired : true or false
// name : for using in forms to make formData
// onChange : receives a setter function of the variable(value)
// rows : number of rows of textArea

export default function FloatingTextAreaInput({
                                                  label,
                                                  value,
                                                  name,
                                                  onChange,
                                                  isRequired,
                                                  isBgOrange,
                                                  error,
                                                  placeholder,
                                                  disabled = false,
                                                  rows = 4,
                                                  minChars,
                                                  maxChars,

                                              }) {


    const [isFocused, setIsFocused] = useState(false);
    const [touched, setTouched] = useState(false);
    const [errorClass, setErrorClass] = useState("border-error-1 text-error-1");

    const hasValue = value !== undefined && value !== null && value !== "";

    useEffect(() => {
        if (isBgOrange) {
            setErrorClass("border-text-1 text-text-1");
        }
    })


    const successClass = "border-text-6 text-text-6";
    const heightDependOnRow = 32 + (rows - 4) * 6;

    return (
        <>
            <div
                className={`w-full inline-flex flex-col relative font-bold z-10 ${(isRequired && touched && !hasValue) ? errorClass : successClass}`}>
                <label className={`origin-bottom-right max-w-[calc(100%-24px)] pointer-events-none z-20 text-sm
                                   whitespace-nowrap absolute transition-all ease-in-out overflow-hidden
                                   ${(isFocused || hasValue) ? "scale-100 -translate-x-7.5 -translate-y-3.5" : "-translate-x-4 translate-y-3.5 scale-125 text-text-6/50"}  
                                   `}>
                    {label}
                </label>
                <div className={`px-4 inline-flex relative items-center rounded-md ${"h-" + heightDependOnRow}`}>
                    <textarea
                        rows={rows}
                        name={name}
                        value={value || ""}
                        minLength={minChars}
                        maxLength={maxChars}
                        placeholder={placeholder}
                        disabled={disabled}
                        aria-label={label}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => {
                            setIsFocused(false);
                            setTouched(true);
                        }}
                        onChange={onChange}
                        className={`mt-4 mb-auto h-auto resize-none text-text-6 w-full bg-transparent focus:outline-none text-sm 
                        ${hasValue || isFocused ? "placeholder:visible" : "placeholder:invisible"}`}/>
                    <fieldset className={`border-2 absolute -top-1 bottom-0 right-0 left-0 pointer-events-none
                                          rounded-lg overflow-hidden border-solid p-0
                                          ${isRequired && touched && !hasValue ? errorClass : successClass}`}>
                        <legend
                            className={`max-w-full h-2 invisible text-sm ${isFocused || hasValue ? "w-auto px-3 mx-4" : "w-0"}`}>
                            {label}
                        </legend>
                    </fieldset>
                </div>
                {error && touched && !hasValue && isRequired && (<div>
                    <p className="px-4 py-1 text-xs">
                        {error}
                    </p>
                </div>)
                }
            </div>
        </>
    )
}