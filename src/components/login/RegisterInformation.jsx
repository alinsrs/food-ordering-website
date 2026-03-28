"use client"


import {useRef, useState} from "react";


import Icon from "@mdi/react";
import {mdiImagePlusOutline} from "@mdi/js";

import {getUrl} from "@/lib/helper";

import FloatingTextInput from "@/components/inputs/FloatingTextInput";
import {FINISH_REGISTRATION} from "@/lib/endPoints/endPoints";

export default function RegisterInformation({setAuthOpen}) {

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const formRef = useRef(null);
    const [profileImage, setProfileImage] = useState("");
    const profileImageRef = useRef(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formRef.current) return;

        const formData = new FormData(formRef.current);
        if (!formData.get("profileImage").size) {
            formData.delete("profileImage");
        }

        try {
            await FINISH_REGISTRATION(formData);
            setAuthOpen(false);
            alert('registration successfully');
        } catch (error) {
            console.error(error);
        }
    };

    const handleProfileInputChange = (e) => {
        if (e) {
            setProfileImage(getUrl(e.target.files[0]));
        } else {
            setProfileImage(getUrl(''))
            profileImageRef.current.value = null;
        }
    }

    return (
        <div className="flex flex-col gap-6 items-center justify-between w-full">
            <h2 className="text-2xl font-bold text-text-6">
                تکمیل اطلاعات
            </h2>
            <form ref={formRef} className="flex flex-col gap-6" onSubmit={handleSubmit}>
                <div className="flex flex-col items-center justify-center gap-4 text-text-5">
                    <label
                        className="relative cursor-pointer bg-background-3 text-text-6 p-1 mx-auto rounded-md hover:bg-background-2 transition">

                        <input
                            type="file"
                            ref={profileImageRef}
                            name="profileImage"
                            accept="image/*"
                            className="hidden"
                            onChange={handleProfileInputChange}
                        />

                        {!profileImage && (
                            <Icon path={mdiImagePlusOutline} size={3}/>
                        )}

                        {profileImage && (
                            <>
                                <img
                                    src={getUrl(profileImage)}
                                    className="w-28 aspect-square object-cover rounded-md border border-background-3"
                                />

                                {/* Clear Button */}
                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        handleProfileInputChange(null)
                                        setProfileImage(null);
                                    }}
                                    className="absolute -top-2 -right-2 bg-red-500 text-white cursor-pointer w-6 h-6 rounded-full
                                        flex items-center justify-center text-sm shadow-md hover:bg-red-600"
                                >
                                    ✕
                                </button>
                            </>
                        )}

                    </label>

                    برای
                    {profileImage ? " تغییر " : " اضافه کردن "}
                    تصویر ضربه بزنید.
                </div>
                <FloatingTextInput value={firstName}
                           name="firstName"
                           onChange={(e) => setFirstName(e.target.value)}
                           label="نام"
                           isRequired={true}
                ></FloatingTextInput>
                <FloatingTextInput value={lastName}
                           name="lastName"
                           onChange={(e) => setLastName(e.target.value)}
                           label="نام خانوادگی"
                           isRequired={true}
                ></FloatingTextInput>
                <FloatingTextInput value={email}
                           name="email"
                           onChange={(e) => setEmail(e.target.value)}
                           label="ایمیل"
                           isRequired={false}
                ></FloatingTextInput>
                <FloatingTextInput value={password}
                           name="password"
                           onChange={(e) => setPassword(e.target.value)}
                           label="رمز عبور"
                           isRequired={true}
                           type={"password"}
                ></FloatingTextInput>

                <button type="submit"
                        className="w-full bg-primary-default text-text-6 px-4 py-2 rounded-md h-12 cursor-pointer">
                    تکمیل اطلاعات
                </button>
            </form>
        </div>
    )
}
