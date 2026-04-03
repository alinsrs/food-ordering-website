"use client";

import FloatingTextInput from "@/components/inputs/FloatingTextInput";
import {useState} from "react";
import ImageInput from "@/components/inputs/ImageInput";

export default function UserProfilePage() {

    const [name, setName] = useState("علی");
    const [lastName, setLastName] = useState("ناصری");
    const [email, setEmail] = useState("test@example.com");
    const [phoneNumber, setPhoneNumber] = useState("09123456789");

    return (
        <form className="w-full grid grid-cols-1 lg:grid-cols-2 gap-10 p-6">
            <div className="lg:col-span-2 flex flex-col gap-6 justify-center items-center">
                <ImageInput/>
            </div>
            <FloatingTextInput
                name="name"
                label="نام"
                isRequired={true}
                value={name}
                onChange={(e) => setName(e.target.value)}/>

            <FloatingTextInput
                name="lastName"
                label="نام خانوادگی"
                isRequired={true}
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}/>

            <FloatingTextInput
                name="email"
                label="ایمیل"
                isRequired={true}
                value={email}
                onChange={(e) => setEmail(e.target.value)}/>

            <FloatingTextInput
                name="phoneNumber"
                label="شماره تماس"
                isRequired={true}
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}/>


            <div className="lg:col-span-2 flex justify-end">

                <button className="bg-primary-default hover:bg-primary-hover rounded-lg text-text-6 p-4" type="submit">
                    ذخیره تغییرات
                </button>

            </div>
        </form>
    );
}
