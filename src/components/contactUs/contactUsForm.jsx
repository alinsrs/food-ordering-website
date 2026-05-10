"use client";

import {useState} from "react";
import FloatingTextInput from "@/components/inputs/FloatingTextInput";
import FloatingTextAreaInput from "@/components/inputs/FloatingTextAreaInput";

export default function ContactUsForm() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [message, setMessage] = useState("");


    return (
        <form className="bg-background-2 flex flex-col gap-6 p-8 rounded-l-lg">
            <FloatingTextInput name="name"
                               label="نام و نام خانوادگی"
                               isRequired={true}
                               value={name}
                               onChange={(e) => setName(e.target.value)}
                               error="وارد کردن نام و نام خانوادگی الزامیست."
            />
            <FloatingTextInput name="email"
                               label="ایمیل"
                               isRequired={true}
                               value={email}
                               onChange={(e) => setEmail(e.target.value)}
                               error="وارد کردن ایمیل الزامیست."
            />
            <FloatingTextInput name="phoneNumber"
                               label="شماره تماس"
                               isRequired={true}
                               value={phone}
                               onChange={(e) => setPhone(e.target.value)}
                               error="وارد کردن شماره تماس الزامیست."
            />
            <FloatingTextAreaInput name="message"
                               label="پیام"
                               isRequired={true}
                               value={message}
                               onChange={(e) => setMessage(e.target.value)}
                                   error="وارد کردن متن پیام الزامیست."

            />

            <button type="submit" className="py-3 px-4 bg-primary-default rounded-lg font-bold">
                ارسال درخواست پشتیبانی
            </button>
        </form>
    )
}