import TextInput from "@/components/inputs/TextInput";
import {useRef, useState} from "react";
import ImageInput from "@/components/inputs/ImageInput";
import {FINISH_REGISTRATION} from "@/lib/endPoints/endPoints";
import Form from "next/form";

export default function RegisterInformation({setAuthOpen}) {

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const formRef = useRef(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formRef.current) return;

        const formData = new FormData(formRef.current);

        try {
            await FINISH_REGISTRATION(formData);
            setAuthOpen(false);
            alert('registration successfully');
        } catch (error) {
            console.error(error);
        }
    };


    return (
        <div className="flex flex-col gap-6 items-center justify-between w-full">
            <h2 className="text-2xl font-bold text-text-6">
                تکمیل اطلاعات
            </h2>
            <form ref={formRef} className="flex flex-col gap-6" onSubmit={handleSubmit}>
                <ImageInput name="profileImage">
                </ImageInput>
                <TextInput value={firstName}
                           name="firstName"
                           onChange={(e) => setFirstName(e.target.value)}
                           label="نام"
                           isRequired={true}
                ></TextInput>
                <TextInput value={lastName}
                           name="lastName"
                           onChange={(e) => setLastName(e.target.value)}
                           label="نام خانوادگی"
                           isRequired={true}
                ></TextInput>
                <TextInput value={email}
                           name="email"
                           onChange={(e) => setEmail(e.target.value)}
                           label="ایمیل"
                           isRequired={false}
                ></TextInput>
                <TextInput value={password}
                           name="password"
                           onChange={(e) => setPassword(e.target.value)}
                           label="رمز عبور"
                           isRequired={true}
                           type={"password"}
                ></TextInput>

                <button type="submit" className="w-full bg-primary-default text-text-6 px-4 py-2 rounded-md h-12 cursor-pointer">
                    تکمیل اطلاعات
                </button>
            </form>
        </div>
    )
}
