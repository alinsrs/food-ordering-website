"use client";

import {useEffect, useState} from "react";

// this component receive some important props
// error : description for error in required inputs
// isBgOrange : in orange sections error color(red) doesnt shown so we use black instead
// isRequired : true or false
// name : for using in forms to make formData
// onChange : receives a setter function of the variable(value)


export default function FloatingTextInput({
                                              label,
                                              value,
                                              onChange,
                                              name,
                                              isRequired,
                                              isBgOrange,
                                              type = "text",
                                              error,
                                              placeholder,
                                              disabled = false,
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


    return (
        <>
            <div
                className={`w-full min-h-14 inline-flex flex-col relative font-bold z-10 ${(isRequired && touched && !hasValue) ? errorClass : successClass}`}>
                <label className={`origin-bottom-right max-w-[calc(100%-24px)] pointer-events-none z-20 text-sm
                                   whitespace-nowrap absolute transition-all ease-in-out overflow-hidden
                                   ${(isFocused || hasValue) ? "scale-100 -translate-x-7 -translate-y-3" : "-translate-x-4.5 translate-y-4.5 scale-115"}  
                                   `}>
                    {label}
                </label>
                <div className="px-4 h-14 inline-flex relative items-center rounded-md">
                    <input
                        type={type}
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
                        className={`mt-auto mb-auto h-full text-text-6 text-sm w-full bg-transparent focus:outline-none ${hasValue || isFocused ? "placeholder:visible" : "placeholder:invisible"}`}/>
                    <fieldset className={`border-2 absolute -top-1 bottom-0 right-0 left-0 pointer-events-none
                                          rounded-lg overflow-hidden border-solid p-0
                                          ${isRequired && touched && !hasValue ? errorClass : successClass}`}>
                        <legend
                            className={`max-w-full h-2 invisible text-sm ${isFocused || hasValue ? "w-auto px-2.5 mx-4" : "w-0"}`}>
                            {label}
                        </legend>
                    </fieldset>
                </div>
                <div>
                    {error && touched && !hasValue && isRequired && (<p className="px-4 py-1 text-xs">
                        {error}
                    </p>)
                    }
                </div>
            </div>
        </>
    )
}