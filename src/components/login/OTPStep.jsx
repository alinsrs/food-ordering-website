"use client";

import {useMemo, useState} from "react";
import ErrorToast from "./ErrorToast";
import Icon from "@mdi/react";
import {mdiArrowRight, mdiClose} from "@mdi/js";
import OTPInput from "@/components/inputs/OTPInput";

export default function OTPStep({
                                    phone,
                                    onVerify,
                                    hasPassword,
                                    onBack,
                                }) {
    const [otp, setOtp] = useState("");
    const [showError, setShowError] = useState(false);
    const [password, setPassword] = useState("");
    const [loginWithPassword, setLoginWithPassword] = useState(false);


    const handleSubmit = () => {
        if (otp === "123456") {
            onVerify(otp);
        } else {
            setShowError(true);
        }
    };

    const handleLoginMethod = () => {
        setLoginWithPassword(!loginWithPassword);
    }

    return (
        <div className="relative">

            {/*if login or register with OTP*/}
            <div className={loginWithPassword ? "hidden" : "flex flex-col gap-6"}>
                <h2 className="text-center text-text-6 text-lg font-semibold mt-8">
                    ورود با کد تایید
                </h2>

                <p className="text-sm text-center text-text-5">
                    کد تایید شش‌رقمی به شماره {phone} ارسال شد.
                </p>

                <OTPInput
                    value={otp}
                    onChange={(val) => {
                        setOtp(val);
                        setShowError(false);
                    }}
                />
                <button
                    onClick={handleLoginMethod}
                    className="text-text-6 text-sm cursor-pointer"
                    >
                    ورود با استفاده از رمز عبور
                </button>

                <button
                    onClick={handleSubmit}
                    disabled={otp.length !== 6}
                    className="bg-primary-default py-3 rounded-md disabled:opacity-50 text-text-6 cursor-pointer"
                >
                    تایید
                </button>

                {showError && (
                    <ErrorToast
                        message="کد تایید نامعتبر است"
                        onClose={() => setShowError(false)}
                    />
                )}
            </div>

        {/*    if login with Password*/}
            <div className={loginWithPassword ? "flex flex-col gap-6" : "hidden"}>
                <h2 className="text-center text-lg font-semibold mt-8 text-text-6">
                    ورود با رمز عبور
                </h2>
                <p className="text-sm text-center text-text-5">
                    رمز عبور مربوط به شماره تلفن {phone} را وارد کنید.
                </p>

                <input type={"password"}
                       value={password}
                       onChange={(e) => setPassword(e.target.value)}
                       className="w-full h-12 text-center border rounded-md text-lg font-semibold focus:outline-none focus:border-2 border-text-6 text-text-6"
                />
                <button
                    onClick={handleLoginMethod}
                    className="text-text-6 text-sm cursor-pointer"
                >
                    ورود با استفاده از رمز یکبار مصرف
                </button>
                <button
                    disabled={password.length < 8}
                    className="bg-primary-default py-3 rounded-md disabled:opacity-50 text-text-6 cursor-pointer"
                >
                    تایید
                </button>
            </div>
        </div>
    );
}