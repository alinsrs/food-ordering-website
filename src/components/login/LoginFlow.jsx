"use client";

import {useState, useRef} from "react";
import PhoneStep from "./PhoneStep";
import OTPStep from "./OTPStep";
import RegisterInformation from "@/components/login/RegisterInformation";
import {useRouter} from "next/navigation";
import {useDispatch} from "react-redux";
import {setIsAuthenticated} from "@/store/slices/authSlice";

export default function LoginFlow({setAuthOpen}) {
    const [step, setStep] = useState(1);
    const [phone, setPhone] = useState("");
    const hasPassword = useRef(false);
    const [otpError, setOtpError] = useState(false);
    const [isNew, setIsNew] = useState(true);

    const router = useRouter()

    const dispatch = useDispatch();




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
    const onVerify =(authenticated, userDetails) => {
        dispatch(setIsAuthenticated(true));

        if (userDetails.isNew) {
            setStep(3);
        } else {
            setAuthOpen(false);
            resetFlow();
            if (userDetails.role === "ADMIN")  router.push("/admin")
            else if (userDetails.role === "SELLER")  router.push("/seller");
            else router.push("/")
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
                reset={resetFlow}
                setAuthOpen={setAuthOpen}
            />
        )}
    </div>
);
}