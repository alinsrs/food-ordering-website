"use client";

import {useEffect, useState} from "react";

import Modal from "@/components/Modal";
import FloatingTextInput from "@/components/inputs/FloatingTextInput";
import {
    ADD_RESTAURANTS,
    CREATE_NEW_ADDRESS,
    EDIT_RESTAURANTS,
    GET_ALL_PROVINCES,
    GET_CITIES
} from "@/lib/endPoints/endPoints";
import FloatingTextAreaInput from "@/components/inputs/FloatingTextAreaInput";
import {toast} from "react-toastify";

export default function AddAddressButton() {

    const [provinces, setProvinces] = useState([]);
    const [cities, setCities] = useState([]);
    const [addAddressModalOpen, setAddAddressModalOpen] = useState(false);
    const [address, setAddress] = useState({
        title: "",
        province: "",
        city: "",
        address: "",
        number: "",
        postalCode: "",
        phoneNumber: "",
        description: "",
    });

    const getProvinces = () => {
        GET_ALL_PROVINCES().then((res) => {
            setProvinces(res);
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

            await CREATE_NEW_ADDRESS(data).then(
                setAddAddressModalOpen(false),
            )

        } catch (error) {
        }
    };

    const addAddressModalHandler = () => {
        setAddAddressModalOpen(true);
    }

    const closeModalHandler = () => {
        setAddAddressModalOpen(false);
        setAddress({
            id: null,
            title: "",
            province: "",
            city: "",
            address: "",
            number: "",
            postalCode: "",
            phoneNumber: "",
            description: ""
        })
    }


    return (
        <>
            <button className="bg-primary-default py-2 px-4 rounded-lg font-bold" onClick={addAddressModalHandler}>
                افزودن آدرس جدید
            </button>


            <Modal isOpen={addAddressModalOpen} onClose={closeModalHandler}>
                <div className="flex flex-col gap-6">
                    <h2 className="text-xl font-bold text-text-6">
                        افزودن آدرس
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

                        <button type={"submit"} className="bg-primary-default text-text-6 rounded-lg py-3 px-4"> افزودن
                            آدرس
                        </button>

                    </form>
                </div>
            </Modal>


        </>
    )
}