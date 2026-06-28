"use client";

import FloatingTextAreaInput from "@/components/inputs/FloatingTextAreaInput";
import FloatingTextInput from "@/components/inputs/FloatingTextInput";
import {useEffect, useRef, useState} from "react";
import {SELLER_CREATE_NEW_ADDRESS, SELLER_EDIT_ADDRESS} from "@/lib/endPoints/endPoints";
import {useRouter} from "next/navigation";
import {toast} from "react-toastify";

export default function EditAddress({address}) {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [addressDetails, setAddressDetails] = useState(() => ({
        id: address?.id ?? null,
        province: address?.province ?? "",
        city: address?.city ?? "",
        address: address?.address ?? "",
        number: address?.number ?? "",
        postalCode: address?.postalCode ?? "",
        phoneNumber: address?.phoneNumber ?? "",
        description: address?.description ?? "",
    }));

    const formRef = useRef(null);

    useEffect(() => {
        if (!address) {
            setAddressDetails({
                id: null,
                province: "",
                city: "",
                address: "",
                number: "",
                postalCode: "",
                phoneNumber: "",
                description: "",
            });
        } else {
            setAddressDetails({
                id: address?.id ?? null,
                province: address?.province ?? "",
                city: address?.city ?? "",
                address: address?.address ?? "",
                number: address?.number ?? "",
                postalCode: address?.postalCode ?? "",
                phoneNumber: address?.phoneNumber ?? "",
                description: address?.description ?? "",
            });
        }
    }, [address]);

    const addressSubmitHandler = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {

            const payload = JSON.stringify(addressDetails);
            if (address?.id) await SELLER_EDIT_ADDRESS(address.id, payload);
                else await SELLER_CREATE_NEW_ADDRESS(payload);

            toast.success("آدرس با موفقیت ثبت شد");

            // Let user see the toast briefly
            setTimeout(() => {
                router.push("/seller/details");
            }, 600);
        } catch (err) {
            toast.error("ثبت آدرس ناموفق بود. دوباره تلاش کنید.");
            console.error(err);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e) => {
        const {name, value} = e.target;
        setAddressDetails((prev) => ({...prev, [name]: value}));
    };

    return (
        <>
            <strong className="text-xl font-bold text-text-6">آدرس رستوران</strong>

            <form ref={formRef} className="w-8/10 flex flex-col gap-6" onSubmit={addressSubmitHandler}>

                <FloatingTextInput name="province"
                                   label="استان"
                                   value={addressDetails.province}
                                   onChange={handleChange}
                                   isRequired={true}
                                   isBgOrange={false}
                                   error="وارد کردن عنوان استان الزامیست."
                                   placeholder="مثلا: تهران"
                />

                <FloatingTextInput name="city"
                                   label="شهر"
                                   value={addressDetails.city}
                                   onChange={handleChange}
                                   isRequired={true}
                                   isBgOrange={false}
                                   error="وارد کردن شهر الزامیست."
                                   placeholder="مثلا: تهران"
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
                                   error="وارد کردن پلاک الزامیست."
                                   placeholder="10"
                />

                <FloatingTextInput name="postalCode"
                                   label="کد پستی"
                                   value={addressDetails.postalCode}
                                   onChange={handleChange}
                                   isRequired={false}
                                   isBgOrange={false}
                                   placeholder="1234567890"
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
                                       isRequired={false}
                                       isBgOrange={false}
                                       placeholder="اگر توضیحی در مورد آدرس دارید بنویسید."
                />

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-primary-default disabled:opacity-60 text-text-6 rounded-lg py-3 px-4"
                >
                    {isSubmitting ? "در حال ثبت..." : "تغییر آدرس"}
                </button>
            </form>
        </>
    );
}