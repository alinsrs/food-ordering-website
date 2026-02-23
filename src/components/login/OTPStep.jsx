"use client";

import { useState } from "react";
import ErrorToast from "./ErrorToast";
import Icon from "@mdi/react";
import { mdiArrowRight, mdiClose } from "@mdi/js";
import OTPInput from "@/components/inputs/OTPInput";

export default function OTPStep({
                                    phone,
                                    onVerify,
                                    onBack,
                                    onClose,
                                }) {
    const [otp, setOtp] = useState("");
    const [showError, setShowError] = useState(false);

    const handleSubmit = () => {
        if (otp === "12345") {
            onVerify(otp);
        } else {
            setShowError(true);
        }
    };

    return (
        <div className="relative flex flex-col gap-6">

            {/* Close button */}
            <button
                onClick={onClose}
                className="absolute top-0 left-0 cursor-pointer"
            >
                <Icon path={mdiClose} size={1} />
            </button>

            {/* Back button */}
            <button
                onClick={onBack}
                className="absolute top-0 right-0 cursor-pointer"
            >
                <Icon path={mdiArrowRight} size={1} />
            </button>

            <h2 className="text-center text-lg font-semibold mt-8">
                کد تایید
            </h2>

            <p className="text-sm text-center text-gray-500">
                کد تایید پنج‌رقمی به شماره {phone} ارسال شد.
            </p>

            <OTPInput
                value={otp}
                onChange={(val) => {
                    setOtp(val);
                    setShowError(false);
                }}
            />

            <button
                onClick={handleSubmit}
                disabled={otp.length !== 6}
                className="bg-primary-default py-3 rounded-md disabled:opacity-50"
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
    );
}