"use client";

import {useEffect, useMemo, useRef, useState} from "react";
import ErrorToast from "./ErrorToast";
import Icon from "@mdi/react";
import {mdiArrowRight, mdiClose} from "@mdi/js";
import OTPInput from "@/components/inputs/OTPInput";
import {SEND_OTP, VERIFY_OTP, VERIFY_PASSWORD} from "@/lib/endPoints/endPoints";

export default function OTPStep({
                                    phone,
                                    onVerify,
                                    hasPassword,
                                    onBack,
                                    startTimerSignal
                                }) {
    const [otp, setOtp] = useState("");
    const [showError, setShowError] = useState(false);
    const [password, setPassword] = useState("");
    const [loginWithPassword, setLoginWithPassword] = useState(false);
    const [countdown, setCountdown] = useState(0);
    const [isResendDisabled, setIsResendDisabled] = useState(false);


    const handleSendPhone = () => {
        if (phone.length === 11) {
            SEND_OTP({phoneNumber: phone}).then(result => {
                startCountdown()
                hasPassword.current = result.hasPassword
            });
        }
    };


    const handleVerifyOtp = () => {
        VERIFY_OTP({phoneNumber: phone, otp}).then(result => {
            localStorage.setItem("token", result.token);
            onVerify(true, result.isNew);
        })
    }

    const handleVerifyPassword = () => {
        VERIFY_PASSWORD({phoneNumber: phone, password}).then(result => {
            localStorage.setItem("token", result.token);
            onVerify(true, result.isNew);
        })
    }


    const handleLoginMethod = () => {
        setLoginWithPassword(!loginWithPassword);
    }


    function formatTime(seconds) {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;

        return `${m}:${s.toString().padStart(2, "0")}`;
    }


    const startCountdown = () => {
        setCountdown(60);
        setIsResendDisabled(true);
    };


    useEffect(() => {
        if (startTimerSignal) {
            startCountdown();
        }
    }, [startTimerSignal]);

    useEffect(() => {

        if (!isResendDisabled) return;

        if (countdown === 0) {
            setIsResendDisabled(false);
            return;
        }

        const timer = setInterval(() => {
            setCountdown(prev => Math.max(0, prev - 1));
        }, 1000);

        return () => clearInterval(timer);

    }, [isResendDisabled, countdown]);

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

                <button
                    onClick={onBack}
                    className="absolute left-0 top-0 text-text-6 p-2 cursor-pointer"
                >
                    بازگشت ←
                </button>

                <OTPInput
                    value={otp}
                    onChange={(val) => {
                        setOtp(val);
                        setShowError(false);
                    }}
                />

                <div className="w-full flex items-center justify-between">
                    <button
                        onClick={() => {
                            handleSendPhone();
                        }}
                        disabled={isResendDisabled}
                        className={`text-text-6 text-sm p-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed`}
                    >
                        {isResendDisabled
                            ? `ارسال مجدد کد تا ${formatTime(countdown)}`
                            : "ارسال مجدد کد"}
                    </button>

                    <button
                        onClick={handleLoginMethod}
                        className={`text-text-6 text-sm cursor-pointer ${hasPassword.current ? "block" : "hidden"}`}
                    >
                        ورود با استفاده از رمز عبور
                    </button>
                </div>

                <button
                    onClick={ handleVerifyOtp }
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

                <button
                    onClick={onBack}
                    className="absolute left-0 top-0 text-text-6 p-2 cursor-pointer"
                >
                    بازگشت ←
                </button>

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
                    onClick={handleVerifyPassword}
                    className="bg-primary-default py-3 rounded-md disabled:opacity-50 text-text-6 cursor-pointer"
                >
                    تایید
                </button>
            </div>
        </div>
    );
}