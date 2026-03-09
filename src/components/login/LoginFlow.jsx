"use client";

import {useState, useRef} from "react";
import PhoneStep from "./PhoneStep";
import OTPStep from "./OTPStep";
import RegisterInformation from "@/components/login/RegisterInformation";

export default function LoginFlow({setIsAuthenticated, setAuthOpen}) {
    const [step, setStep] = useState(1);
    const [phone, setPhone] = useState("");
    const hasPassword = useRef(false);
    const [otpError, setOtpError] = useState(false);
    const [isNew, setIsNew] = useState(true);




    const resetFlow = () => {
        setStep(1);
        setPhone("");
        setIsNew(true);
        hasPassword.current = false;
    };

    const resetPhone = () => {
        setPhone("");
    }

    // check phone number and send OTP
    const onSendOTP = (userHasPassword) => {
        hasPassword.current = userHasPassword;
        setStep(2);
    }


    // verify user with password/otp
    const onVerify =(authenticated, isNewUser) => {
        setIsAuthenticated(authenticated);

        if (isNewUser) {
            setStep(3);
        } else {
            setAuthOpen(false);
        }
    }

return (
    <div className="max-w-sm mx-auto p-6">
        {step === 1 && (
            <PhoneStep
                setAuthOpen={setAuthOpen}
                phone={phone}
                setPhone={setPhone}
                onSendOTP={onSendOTP}
            />
        )}

        {step === 2 && (
            <OTPStep
                phone={phone}
                onVerify={onVerify}
                hasPassword={hasPassword}
                onBack={resetFlow}
                startTimerSignal={step === 2}
            />
        )}
        {step === 3 && isNew && (
            <RegisterInformation
                phone={phone}
                setAuthOpen={setAuthOpen}
            />
        )}
    </div>
);
}