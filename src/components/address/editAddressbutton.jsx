"use client";

import Icon from "@mdi/react";
import {mdiPencil} from "@mdi/js";
import {useEffect, useState} from "react";
import Modal from "@/components/Modal";
import FloatingTextInput from "@/components/inputs/FloatingTextInput";
import FloatingTextAreaInput from "@/components/inputs/FloatingTextAreaInput";
import {CREATE_NEW_ADDRESS, USER_EDIT_ADDRESS} from "@/lib/endPoints/endPoints";

export default function EditAddressButton({addressData, onSuccess}) {

    const [openEditModal, setOpenEditModal] = useState(false);
    const [address, setAddress] = useState({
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

    useEffect(() => {
        setAddress({
            id: addressData.id,
            title: addressData.title,
            province: addressData.province,
            city: addressData.city,
            address: addressData.address,
            number: addressData.number,
            postalCode: addressData.postalCode,
            phoneNumber: addressData.phoneNumber,
            description: addressData.description,
        })
    }, []);

    const handleChange = (e) => {
        const {name, value, files} = e.target;

        setAddress((prev) => ({
            ...prev, [name]: value,
        }));
    };


    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const data = JSON.stringify({
                title: address.title,
                province: address.province,
                city: address.city,
                address: address.address,
                number: address.number,
                postalCode: address.postalCode,
                phoneNumber: address.phoneNumber,
                description: address.description,
            });

            // صبر می‌کنیم تا عملیات ویرایش با موفقیت انجام شود
            await USER_EDIT_ADDRESS(address.id, data);

            // حالا که موفق بود، onSuccess را اجرا می‌کنیم
            onSuccess();

            // و در نهایت مودال را می‌بندیم
            setOpenEditModal(false);

        } catch (error) {
            console.error("خطا در ویرایش آدرس:", error);
        }
    };


    const openModalHandler = () => {
        setOpenEditModal(true);
    }

    const closeModalHandler = () => {
        setOpenEditModal(false);
    }

    return (
        <>
            <button className="cursor-pointer" onClick={openModalHandler}>
                <Icon path={mdiPencil} size={1}
                      className="rounded-md text-text-6 bg-background-4 p-1"
                ></Icon>
            </button>


            <Modal isOpen={openEditModal} onClose={closeModalHandler}>
                <div className="flex flex-col gap-6">
                    <h2 className="text-xl font-bold text-text-6">
                        ویرایش آدرس
                    </h2>
                    <form className="w-full flex flex-col gap-4" onSubmit={handleSubmit}>
                        <FloatingTextInput name="title"
                                           label="عنوان آدرس"
                                           value={address.title}
                                           onChange={handleChange}
                                           isRequired={true}
                                           isBgOrange={false}
                                           error="وارد کردن عنوان آدرس الزامیست."
                                           placeholder="مثلا: خانه"
                        />

                        <FloatingTextInput name="province"
                                           label="استان"
                                           value={address.province}
                                           onChange={handleChange}
                                           isRequired={true}
                                           isBgOrange={false}
                                           error="وارد کردن عنوان آدرس الزامیست."
                                           placeholder="مثلا: خانه"
                        />

                        <FloatingTextInput name="city"
                                           label="شهر"
                                           value={address.city}
                                           onChange={handleChange}
                                           isRequired={true}
                                           isBgOrange={false}
                                           error="وارد کردن عنوان آدرس الزامیست."
                                           placeholder="مثلا: خانه"
                        />

                        <FloatingTextAreaInput name="address"
                                               label="نشانی"
                                               value={address.address}
                                               onChange={handleChange}
                                               isRequired={true}
                                               isBgOrange={false}
                                               error="وارد کردن نشانی الزامیست."
                                               placeholder="خیابان اصلی، فرعی و واحد"
                        />

                        <FloatingTextInput name="number"
                                           label="پلاک"
                                           value={address.number}
                                           onChange={handleChange}
                                           isRequired={true}
                                           isBgOrange={false}
                                           error="وارد کردن نشانی الزامیست."
                                           placeholder="خیابان اصلی، فرعی و واحد"
                        />

                        <FloatingTextInput name="postalCode"
                                           label="کد پستی"
                                           value={address.postalCode}
                                           onChange={handleChange}
                                           isRequired={true}
                                           isBgOrange={false}
                                           error="وارد کردن نشانی الزامیست."
                                           placeholder="خیابان اصلی، فرعی و واحد"
                        />

                        <FloatingTextInput name="phoneNumber"
                                           label="شماره تماس"
                                           value={address.phoneNumber}
                                           onChange={handleChange}
                                           isRequired={true}
                                           isBgOrange={false}
                                           error="وارد کردن شماره تماس الزامیست."
                                           placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                        />

                        <FloatingTextAreaInput name="description"
                                               label="توضیحات (اختیاری)"
                                               value={address.description}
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
                </div>
            </Modal>
        </>
    )
}