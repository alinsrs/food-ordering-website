"use client";

import FloatingTextInput from "@/components/inputs/FloatingTextInput";
import {useEffect, useRef, useState} from "react";
import ImageInput from "@/components/inputs/ImageInput";
import {GET_CURRENT_USER, USER_DETAILS_EDIT} from "@/lib/endPoints/endPoints";
import {toast} from "react-toastify";
import ChangePassword from "@/components/user/changePassword";

export default function UserProfilePage() {

    const [form, setForm] = useState({
        firstName: "", lastName: "", phoneNumber: "", email: "", profileImage: null, preview: null,
    });

    const formRef = useRef(null);

    useEffect(() => {
        GET_CURRENT_USER().then((user) => {
            setForm({
                firstName: user.firstName,
                lastName: user.lastName,
                phoneNumber: user.phoneNumber,
                email: user.email,

                profileImage: null, // no File initially
                preview: user.profileImage // <-- STRING from backend
            })
        })
    }, []);

    const handleChange = (e) => {
        const {name, value, file, preview} = e.target;


        if (name === "profileImage") {
            setForm((prev) => ({
                ...prev,
                profileImage: file,
                preview: preview
            }));
            return;
        }
        setForm((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData(formRef.current);

        // Send the image ONLY if a NEW file has been selected
        if (!(form.profileImage instanceof File)) {
            formData.delete("profileImage");
        }

        try {
            await USER_DETAILS_EDIT(formData);

            toast.success("تغییر اطلاعات پروفایل با موفقیت انجام شد.");
        } catch (error) {
            toast.error(error.fieldErrors);
        }
    }


    return (
        <div className="w-full p-6">
            <div className="w-full flex flex-row justify-end items-center">
                <ChangePassword  user={form} />
            </div>
            <form ref={formRef} onSubmit={handleSubmit} className="w-full grid grid-cols-1 lg:grid-cols-2 gap-10 p-6">
                <div className="lg:col-span-2 flex flex-col gap-6 justify-center items-center">
                    <ImageInput name="profileImage" preview={form.preview} onChange={handleChange}/>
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
                    disabled={true}
                    value={form.phoneNumber}
                    onChange={handleChange}/>


                <div className="lg:col-span-2 flex justify-end">

                    <button className="bg-primary-default hover:bg-primary-hover font-bold rounded-lg text-text-6 p-4"
                            type="submit">
                        ذخیره تغییرات
                    </button>

                </div>
            </form>
        </div>
    );
}
