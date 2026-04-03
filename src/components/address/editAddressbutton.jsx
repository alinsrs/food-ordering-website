"use client";

import Icon from "@mdi/react";
import {mdiPencil} from "@mdi/js";
import {useState} from "react";
import Modal from "@/components/Modal";
import FloatingTextInput from "@/components/inputs/FloatingTextInput";

export default function EditAddressButton({addressData}) {

    const [openEditModal, setOpenEditModal] = useState(false);
    const [addressTitle, setAddressTitle] = useState(addressData.addressTitle.value);
    const [address, setAddress] = useState(addressData.address.value);
    const [phoneNumber, setPhoneNumber] = useState(addressData.phoneNumber.value);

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