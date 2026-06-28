"use client";

import Icon from "@mdi/react";
import {mdiPencil} from "@mdi/js";
import {useEffect, useState} from "react";
import Modal from "@/components/Modal";
import FloatingTextInput from "@/components/inputs/FloatingTextInput";
import FloatingTextAreaInput from "@/components/inputs/FloatingTextAreaInput";
import {CREATE_NEW_ADDRESS, GET_ALL_PROVINCES, GET_CITIES, USER_EDIT_ADDRESS} from "@/lib/endPoints/endPoints";
import {toast} from "react-toastify";

export default function EditAddressButton({addressData, onSuccess}) {

    const [provinces, setProvinces] = useState([]);
    const [cities, setCities] = useState([]);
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

    const getProvinces = () => {
        GET_ALL_PROVINCES().then((res) => {
            setProvinces(res);
            const selectedProvince = res.find(
                (res) => res.name === addressData.province
            )
            console.log(selectedProvince);
            if (selectedProvince) {
                getCities(selectedProvince.id);
            }
        }).catch((err) => {
            toast.error(err.message);
        })
    }

    const getCities = (provinceId) => {
        GET_CITIES(provinceId).then((res) => {
            setCities(res);
        })
        console.log(cities)
    }

    useEffect(() => {
        getProvinces();
    }, [])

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
        setAddress( {
            id: addressData.id,
            title: addressData.title,
            province: addressData.province,
            city: addressData.city,
            address:  addressData.address,
            number: addressData.number,
            postalCode: addressData.postalCode,
            phoneNumber: addressData.phoneNumber,
            description: addressData.description,
        }
    )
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
                    <form className="w-full flex flex-col gap-6" onSubmit={handleSubmit}>
                        <FloatingTextInput name="title"
                                           label="عنوان آدرس"
                                           value={address.title}
                                           onChange={handleChange}
                                           isRequired={true}
                                           isBgOrange={false}
                                           error="وارد کردن عنوان آدرس الزامیست."
                                           placeholder="مثلا: خانه"
                        />

                        <select
                            name="province"
                            value={address.province}
                            onChange={(e) => {
                                handleChange(e);

                                const selectedProvince = provinces.find(
                                    (province) => province.name === e.target.value
                                );

                                if (selectedProvince) {
                                    getCities(selectedProvince.id);
                                }
                            }}
                            title="استان"
                            className="min-h-10 outline-none border-2 text-text-6 p-3 rounded-md bg-background-1"
                        >
                            <option value="" disabled>
                                استان
                            </option>

                            {provinces.map((province) => (
                                <option key={province.id} value={province.name}>
                                    {province.name}
                                </option>
                            ))}
                        </select>


                        <select name="city" value={address.city} onChange={handleChange} title="شهر"
                                className="min-h-10 outline-none border-2 text-text-6 p-3 rounded-md bg-background-1">
                            <option value="" disabled>
                                شهر
                            </option>
                            {cities.map((city, index) => (
                                <option key={index} value={city.name}>
                                    {city.name}
                                </option>
                            ))}
                        </select>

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