"use client";

import Modal from "@/components/Modal";

import {useState} from "react";
import FloatingTextInput from "@/components/inputs/FloatingTextInput";
import {USER_CHANGE_PASSWORD, USER_CHANGE_PASSWORD_SEND_OTP} from "@/lib/endPoints/endPoints";
import {toast} from "react-toastify";
import OTPInput from "@/components/inputs/OTPInput";

export default function ChangePassword({user}) {

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [password, setPassword] = useState("");
    const [passwordRepeat, setPasswordRepeat] = useState("");
    const [otp, setOTP] = useState("");
    const [step, setStep] = useState(1);

    const sendOtp = () => {
        USER_CHANGE_PASSWORD_SEND_OTP({password}).then(result => {
                if (password === passwordRepeat) setStep(2)
            }
        ).catch(error => {
            toast.error(error.message);
        })
    }

    const changePassword = () => {
        USER_CHANGE_PASSWORD({password, otp}).then(result => {
            toast.success("رمز عبور با موفقیت تغییر پیدا کرد.")
            resetForm()
            closeModal()
        }).catch(error => {
            toast.error(error.message);
        })
    }

    const openModal = () => {
        setIsModalOpen(true);
    }

    const closeModal = () => {
        setIsModalOpen(false);
        resetForm()
    }

    const resetForm = () => {
        setPassword("");
        setPasswordRepeat("")
        setOTP("");
        setStep(1);
    }

    return (
        <>
            <button className="bg-primary-default px-3 py-2 rounded-md text-text-6" onClick={openModal}>
                تغییر پسورد
            </button>

            <Modal isOpen={isModalOpen} onClose={closeModal}>
                {step === 1 && (<div className="w-full flex flex-col gap-10">
                    <strong className="text-text-6 font-bold text-lg">
                        رمز جدید خود را وارد کنید و روی ثبت کلیک کنید.
                    </strong>

                    <FloatingTextInput
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        isBgOrange={false}
                        isDisabled={true}
                        label="رمز عبور جدید"
                        error="وارد کردن رمز اجباری است"
                        placeholder="رمز می‌تواند شامل حروف انگلیسی باشد."/>

                    <FloatingTextInput
                        type="password"
                        value={passwordRepeat}
                        onChange={(e) => setPasswordRepeat(e.target.value)}
                        isBgOrange={false}
                        isDisabled={true}
                        label="رمز عبور جدید"
                        error="وارد کردن رمز اجباری است"
                        placeholder="رمز می‌تواند شامل حروف انگلیسی باشد."/>

                    <button className="bg-primary-default px-3 py-2 rounded-md text-text-6" onClick={sendOtp}>
                        ثبت
                    </button>
                </div>)}

                {step === 2 && (<div className="w-full flex flex-col gap-10">

                    <strong className="text-text-6 font-bold text-lg">
                        {`کد پیامک شده به شماره ${user.phoneNumber} را وارد کنید.`}
                    </strong>

                    <OTPInput
                        value={otp}
                        onChange={(val) => {
                            setOTP(val);
                        }}
                    />

                    <button className="bg-primary-default px-3 py-2 rounded-md text-text-6" onClick={changePassword}>
                        تغییر رمز عبور
                    </button>
                </div>)}
            </Modal>
        </>
    )
}