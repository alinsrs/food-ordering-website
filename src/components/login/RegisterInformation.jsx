import TextInput from "@/components/inputs/TextInput";
import {useState} from "react";
import ImageInput from "@/components/inputs/ImageInput";

export default function RegisterInformation() {

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

return (
    <div className="flex flex-col gap-6 items-center justify-between w-full">
        <h2 className="text-2xl font-bold text-text-6">
            تکمیل اطلاعات
        </h2>
        <ImageInput>
        </ImageInput>
        <TextInput value={firstName}
                   onChange={(e) => setFirstName(e.target.value)}
                   label="نام"
                   isRequired={true}
        ></TextInput>
        <TextInput value={lastName}
                   onChange={(e) => setLastName(e.target.value)}
                   label="نام خانوادگی"
                   isRequired={true}
        ></TextInput>
        <TextInput value={email}
                   onChange={(e) => setEmail(e.target.value)}
                   label="ایمیل"
                   isRequired={false}
        ></TextInput>
        <TextInput value={password}
                   onChange={(e) => setPassword(e.target.value)}
                   label="رمز عبور"
                   isRequired={true}
                   type={"password"}
        ></TextInput>

        <button className="w-full bg-primary-default text-text-6 px-4 py-2 rounded-md h-12 cursor-pointer">
            تکمیل اطلاعات
        </button>
    </div>
)
}
