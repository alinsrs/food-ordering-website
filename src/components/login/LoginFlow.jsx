"use client";

import {useState} from "react";
import PhoneStep from "./PhoneStep";
import OTPStep from "./OTPStep";
import RegisterInformation from "@/components/login/RegisterInformation";
import {SEND_OTP} from "@/lib/endPoints/endPoints";

export default function LoginFlow() {
    const [step, setStep] = useState(1);
    const [phone, setPhone] = useState("");
    const [hasPassword, setHasPassword] = useState(true);
    const [otpError, setOtpError] = useState(false);
    const [isNew, setIsNew] = useState(true);

    const handleSendPhone = () => {
        if (phone.length === 11) {
            SEND_OTP(phone).then(result => {
                setStep(2);
            });
        }
    };


    const handleVerifyOtp = (otp) => {
        // Fake validation (replace with API call)
        if (otp === "123456") {
            alert("Login success");
            setStep(3)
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
                    hasPassword={hasPassword}
                    onVerify={handleVerifyOtp}
                    onBack={() => setStep(1)}
                    onClose={() => setStep(1)}
                />
            )}
            {step === 3 && isNew && (
                <RegisterInformation
                                    phone={phone}

                />
            )}
        </div>
    );
}