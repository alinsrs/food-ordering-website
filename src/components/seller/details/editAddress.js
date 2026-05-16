import FloatingTextAreaInput from "@/components/inputs/FloatingTextAreaInput";
import FloatingTextInput from "@/components/inputs/FloatingTextInput";
import {useEffect, useState} from "react";

export default function EditAddress({address}) {

    const [addressDetails, setAddressDetails] = useState(() => ({
        id: address?.id ?? null,
        title: address?.title ?? "",
        province: address?.province ?? "",
        city: address?.city ?? "",
        address: address?.address ?? "",
        number: address?.number ?? "",
        postalCode: address?.postalCode ?? "",
        phoneNumber: address?.phoneNumber ?? "",
        description: address?.description ?? "",
    }));

    useEffect(() => {
        if (!address) {
            setAddressDetails({
                id: null,
                title: "",
                province: "",
                city: "",
                address: "",
                number: "",
                postalCode: "",
                phoneNumber: "",
                description: "",
            });
        }

    }, [address]);

    const addressSubmitHandler = (e) => {
        e.preventDefault();
        // API call here
    };


    const handleChange = (e) => {
        const {name, value, files} = e.target;

        setAddressDetails((prev) => ({
            ...prev, [name]: value,
        }));
    };

    return (
        <>
            <strong className="text-xl font-bold text-text-6">
                آدرس رستوران
            </strong>
            <form className="w-8/10 flex flex-col gap-6" onSubmit={addressSubmitHandler}>
                <FloatingTextInput name="title"
                                   label="عنوان آدرس"
                                   value={addressDetails.title}
                                   onChange={handleChange}
                                   isRequired={true}
                                   isBgOrange={false}
                                   error="وارد کردن عنوان آدرس الزامیست."
                                   placeholder="مثلا: خانه"
                />

                <FloatingTextInput name="province"
                                   label="استان"
                                   value={addressDetails.province}
                                   onChange={handleChange}
                                   isRequired={true}
                                   isBgOrange={false}
                                   error="وارد کردن عنوان آدرس الزامیست."
                                   placeholder="مثلا: خانه"
                />

                <FloatingTextInput name="city"
                                   label="شهر"
                                   value={addressDetails.city}
                                   onChange={handleChange}
                                   isRequired={true}
                                   isBgOrange={false}
                                   error="وارد کردن عنوان آدرس الزامیست."
                                   placeholder="مثلا: خانه"
                />

                <FloatingTextAreaInput name="address"
                                       label="نشانی"
                                       value={addressDetails.address}
                                       onChange={handleChange}
                                       isRequired={true}
                                       isBgOrange={false}
                                       error="وارد کردن نشانی الزامیست."
                                       placeholder="خیابان اصلی، فرعی و واحد"
                />

                <FloatingTextInput name="number"
                                   label="پلاک"
                                   value={addressDetails.number}
                                   onChange={handleChange}
                                   isRequired={true}
                                   isBgOrange={false}
                                   error="وارد کردن نشانی الزامیست."
                                   placeholder="خیابان اصلی، فرعی و واحد"
                />

                <FloatingTextInput name="postalCode"
                                   label="کد پستی"
                                   value={addressDetails.postalCode}
                                   onChange={handleChange}
                                   isRequired={true}
                                   isBgOrange={false}
                                   error="وارد کردن نشانی الزامیست."
                                   placeholder="خیابان اصلی، فرعی و واحد"
                />

                <FloatingTextInput name="phoneNumber"
                                   label="شماره تماس"
                                   value={addressDetails.phoneNumber}
                                   onChange={handleChange}
                                   isRequired={true}
                                   isBgOrange={false}
                                   error="وارد کردن شماره تماس الزامیست."
                                   placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                />

                <FloatingTextAreaInput name="description"
                                       label="توضیحات (اختیاری)"
                                       value={addressDetails.description}
                                       onChange={handleChange}
                                       isRequired={true}
                                       isBgOrange={false}
                                       error="وارد کردن نشانی الزامیست."
                                       placeholder="خیابان اصلی، فرعی و واحد"
                />

                <button type={"submit"} className="bg-primary-default text-text-6 rounded-lg py-3 px-4">
                    تغییر آدرس
                </button>

            </form>
        </>
    )
}