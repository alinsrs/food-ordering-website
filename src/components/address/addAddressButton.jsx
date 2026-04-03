"use client";

import {useState} from "react";

import Modal from "@/components/Modal";
import FloatingTextInput from "@/components/inputs/FloatingTextInput";

export default function AddAddressButton() {

    const [addAddressModalOpen, setAddAddressModalOpen] = useState(false);
    const [addressTitle, setAddressTitle] = useState("");
    const [address, setAddress] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");

    const addAddressModalHandler = () => {
        setAddAddressModalOpen(true);
    }

    const closeModalHandler = () => {
        setAddAddressModalOpen(false);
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
                    <form className="w-full flex flex-col gap-4">
                        <FloatingTextInput name="title"
                                           label="عنوان آدرس"
                                           value={addressTitle}
                                           onChange={(e) => setAddressTitle(e.target.value)}
                                           isRequired={true}
                                           isBgOrange={false}
                                           error="وارد کردن عنوان آدرس الزامیست."
                                           placeholder="مثلا: خانه"
                        />

                        <FloatingTextInput name="address"
                                           label="نشانی"
                                           value={address}
                                           onChange={(e) => setAddress(e.target.value)}
                                           isRequired={true}
                                           isBgOrange={false}
                                           error="وارد کردن نشانی الزامیست."
                                           placeholder="خیابان اصلی، فرعی و واحد"
                        />

                        <FloatingTextInput name="phoneNumber"
                                           label="شماره تماس"
                                           value={phoneNumber}
                                           onChange={(e) => setPhoneNumber(e.target.value)}
                                           isRequired={true}
                                           isBgOrange={false}
                                           error="وارد کردن شماره تماس الزامیست."
                                           placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                        />

                        <button type={"submit"} className="bg-primary-default text-text-6 rounded-lg py-3 px-4"> افزودن آدرس</button>

                    </form>
                </div>
            </Modal>


        </>
    )
}