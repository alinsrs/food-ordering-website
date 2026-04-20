"use client";

import FloatingTextInput from "@/components/inputs/FloatingTextInput";
import {useEffect, useRef, useState} from "react";
import ImageInput from "@/components/inputs/ImageInput";
import {GET_CURRENT_USER} from "@/lib/endPoints/endPoints";

export default function UserProfilePage() {

    const [form, setForm] = useState({
        firstName: "", lastName: "", phoneNumber: "", email: "", profileImage: null
    });

    const formRef = useRef(null);

    useEffect(() => {
        GET_CURRENT_USER().then((user) => {
            setForm({
                firstName: user.firstName,
                lastName: user.lastName,
                phoneNumber: user.phoneNumber,
                email: user.email,
                profileImage: user.profileImage,
            })
        })
    }, []);

    const handleChange = (e) => {
        const {name, value, files} = e.target;

        if (name === "image") {
            return;
        }

        setForm((prev) => ({
            ...prev, [name]: value,
        }));
    };

    return (
        <form className="w-full grid grid-cols-1 lg:grid-cols-2 gap-10 p-6">
            <div className="lg:col-span-2 flex flex-col gap-6 justify-center items-center">
                <ImageInput/>
            </div>
            <FloatingTextInput
                name="firstName"
                label="نام"
                isRequired={true}
                value={form.firstName}
                onChange={handleChange}/>

            <FloatingTextInput
                name="lastName"
                label="نام خانوادگی"
                isRequired={true}
                value={form.lastName}
                onChange={handleChange}/>

            <FloatingTextInput
                name="email"
                label="ایمیل"
                isRequired={true}
                value={form.email}
                onChange={handleChange}/>

            <FloatingTextInput
                name="phoneNumber"
                label="شماره تماس"
                isRequired={true}
                value={form.phoneNumber}
                onChange={handleChange}/>


            <div className="lg:col-span-2 flex justify-end">

                <button className="bg-primary-default hover:bg-primary-hover rounded-lg text-text-6 p-4" type="submit">
                    ذخیره تغییرات
                </button>

            </div>
        </form>
    );
}
