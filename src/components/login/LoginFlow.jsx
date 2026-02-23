"use client";

import {useState} from "react";
import PhoneStep from "./PhoneStep";
import OTPStep from "./OTPStep";

export default function LoginFlow() {
    const [step, setStep] = useState(1);
    const [phone, setPhone] = useState("");
    const [otpError, setOtpError] = useState(false);

    const handleSendPhone = () => {
        if (phone.length === 11) {
            setStep(2);
        }
    };

    const handleVerifyOtp = (otp) => {
        // Fake validation (replace with API call)
        if (otp === "12345") {
            alert("Login success");
        } else {
            setOtpError(true);
        }
    };

    return (
        <div className="max-w-sm mx-auto p-6">
            {step === 1 && (
                <PhoneStep
                    phone={phone}
                    setPhone={setPhone}
                    onSubmit={handleSendPhone}
                />
            )}

            {step === 2 && (
                <OTPStep
                    phone={phone}
                    onVerify={handleVerifyOtp}
                    onBack={() => setStep(1)}
                    onClose={() => setStep(1)}
                />
            )}
        </div>
    );
}