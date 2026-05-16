"use client";

import {useState} from "react";
import FloatingTextInput from "@/components/inputs/FloatingTextInput";
import FloatingTextAreaInput from "@/components/inputs/FloatingTextAreaInput";
import {SEND_CONTACTUS} from "@/lib/endPoints/endPoints";
import {useRouter} from "next/navigation";

export default function ContactUsForm() {

    const router = useRouter();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [message, setMessage] = useState("");
    const [formMessage, setFormMessage] = useState("");


    const handleSubmit = (e) => {
        e.preventDefault();

        const data = {
            name,
            email : email || null,
            phoneNumber : phoneNumber || null,
            message,
        }

        SEND_CONTACTUS(data).then((result) => {
            setFormMessage('درخواست شما با موفقیت ثبت شد.')

            setTimeout(() => {
                router.push('/')
            }, 3000)

        }).catch((err) => {
            setFormMessage(err?.message || "خطایی در ارسال درخواست رخ داد. دوباره تلاش کنید.");
        })
    }


    return (
        <form className="bg-background-2 flex flex-col gap-6 p-8 rounded-l-lg" onSubmit={handleSubmit}>
            <FloatingTextInput name="name"
                               label="نام و نام خانوادگی"
                               isRequired={true}
                               value={name}
                               onChange={(e) => setName(e.target.value)}
                               error="وارد کردن نام و نام خانوادگی الزامیست."
            />
            <FloatingTextInput name="email"
                               label="ایمیل"
                               isRequired={false}
                               value={email}
                               onChange={(e) => setEmail(e.target.value)}
                               error="وارد کردن ایمیل الزامیست."
            />
            <FloatingTextInput name="phoneNumber"
                               label="شماره تماس"
                               isRequired={false}
                               value={phoneNumber}
                               onChange={(e) => setPhoneNumber(e.target.value)}
                               error="وارد کردن شماره تماس الزامیست."
            />
            <FloatingTextAreaInput name="message"
                               label="پیام"
                               isRequired={true}
                               value={message}
                                   minChars={30}
                                   maxChars={600}
                               onChange={(e) => setMessage(e.target.value)}
                                   error="وارد کردن متن پیام الزامیست."

            />

            <button type="submit" className="py-3 px-4 bg-primary-default rounded-lg font-bold">
                ارسال درخواست پشتیبانی
            </button>

            {formMessage && <p>{formMessage}</p>}
        </form>
    )
}