"use client";

import {useState} from "react";


import Icon from "@mdi/react";
import {mdiSendVariantOutline, mdiInstagram, mdiWhatsapp} from '@mdi/js';


import FloatingTextInput from "@/components/inputs/FloatingTextInput";
import FloatingTextAreaInput from "@/components/inputs/FloatingTextAreaInput";
import {SEND_CONTACTUS} from "@/lib/endPoints/endPoints";
import {toast} from "react-toastify";


export default function Footer() {

    const [name, setName] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    const resetForm = () => {
        setName("");
        setPhoneNumber(null);
        setEmail(null);
        setMessage("");
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        const data = {
            name,
            email : email || null,
            phoneNumber : phoneNumber || null,
            message,
        }

        SEND_CONTACTUS(data).then((result) => {
            resetForm();
        })
    }


    return (
        <footer className="w-full bg-primary-default relative mt-auto z-40 border-t shadow-xl">
            <div className="max-w-480 mx-auto px-4 md:px-14 py-10">
                <div className="grid  gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="flex flex-col gap-3">
                        <strong className="text-text-6 font-bold text-xl">
                            دسترسی آسان
                        </strong>
                        <ul className="flex flex-col gap-5">
                            <li className="text-text-6 text-sm cursor-pointer">
                                <a>
                                    پرسش های متداول
                                </a>
                            </li>
                            <li className="text-text-6 text-sm cursor-pointer">
                                <a>
                                    قوانین
                                </a>
                            </li>
                            <li className="text-text-6 text-sm cursor-pointer">
                                <a>
                                    حریم خصوصی
                                </a>
                            </li>
                            <li className="text-text-6 text-sm flex gap-2">
                                <a>
                                    <Icon path={mdiWhatsapp} size={1} className="cursor-pointer"/>
                                </a>
                                <a>
                                    <Icon path={mdiInstagram} size={1} className="cursor-pointer"/>
                                </a>
                                <a>
                                    <Icon className="-rotate-45 cursor-pointer" path={mdiSendVariantOutline} size={1}/>
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div className="flex flex-col gap-5">
                        <strong className="text-text-6 font-bold text-xl">دسته بندی ها</strong>
                        <ul className="flex flex-col gap-5">
                            <li className="text-text-6  text-sm cursor-pointer">
                                <a>فست فود</a>
                            </li>
                            <li className="text-text-6  text-sm cursor-pointer">
                                <a>سنتی</a>
                            </li>
                            <li className="text-text-6  text-sm cursor-pointer">
                                <a>کافه</a>
                            </li>
                            <li className="text-text-6  text-sm cursor-pointer">
                                <a>آسیای شرقی</a>
                            </li>
                        </ul>
                    </div>
                    <div className="hidden md:flex flex-col col-span-2 gap-6">
                        <strong className="text-text-6 font-bold text-xl">پیام به پشتیبانی</strong>
                        <form className="grid grid-cols-2 gap-5" onSubmit={handleSubmit}>
                            <div className="flex flex-col gap-4 justify-between">

                                <FloatingTextInput
                                    isRequired={true}
                                    isBgOrange={true}
                                    label="نام و نام خانوادگی"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    error="وارد کردن نام الزامیست"
                                ></FloatingTextInput>

                                <FloatingTextInput
                                    isRequired={false}
                                    isBgOrange={true}
                                    label="شماره تماس"
                                    value={phoneNumber}
                                    onChange={(e) => setPhoneNumber(e.target.value)}
                                    error="وارد کردن شماره تماس الزامیست"
                                ></FloatingTextInput>

                                <FloatingTextInput
                                    isRequired={false}
                                    isBgOrange={true}
                                    label="ایمیل"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                ></FloatingTextInput>
                            </div>
                            <div className="flex flex-col gap-5 justify-between">
                                <FloatingTextAreaInput
                                    isRequired={true}
                                    isBgOrange={true}
                                    label="متن پیام شما"
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    error="وارد کردن متن پیام الزامیست."
                                ></FloatingTextAreaInput>

                                <button className="float-end border-2 h-14 p-2.5 rounded-md" type={"submit"}>
                                    ارسال پیام
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </footer>
    )
}