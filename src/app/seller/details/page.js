"use client";

import {useEffect, useRef, useState} from "react";
import {EDIT_SELLER_DETAILS, GET_CURRENT_SELLERS, GET_CURRENT_USER} from "@/lib/endPoints/endPoints";
import FloatingTextInput from "@/components/inputs/FloatingTextInput";
import ImageInput from "@/components/inputs/ImageInput";
import FloatingTextAreaInput from "@/components/inputs/FloatingTextAreaInput";
import EditAddress from "@/components/seller/details/editAddress";
import {useSelector} from "react-redux";

export default function SellerProfilePage() {

    const formRef = useRef(null);
    const [sellerDetails, setSellerDetails] = useState({});
    const [form, setForm] = useState({
        name: "",
        logo: null,
        preview: null,
        phoneNumber: "",
        about: "",
    });
    const getSellerDetails = () => {
        GET_CURRENT_SELLERS().then(data => {
            setSellerDetails(data);
            const restaurant = data;

            setForm({
                name: restaurant?.name ?? "",
                logo: restaurant?.logo ?? null,
                preview: restaurant?.logo ?? null,
                phoneNumber: restaurant?.phoneNumber ?? "",
                about: restaurant?.about ?? "",
            });
        });
    };

    const restaurantId = useSelector((state) => state.seller.restaurantId);


    useEffect(() => {
        getSellerDetails();
    }, []);

    const submitHandler = async (e) => {
        e.preventDefault();

        const formData = new FormData(formRef.current);

        if (!(form.logo instanceof File)) {
            formData.delete("logo");
        }


        await EDIT_SELLER_DETAILS(restaurantId, formData);

        getSellerDetails();

        setForm({
            name: "",
            phoneNumber: "",
            email: "",
            logo: null,
            preview: null
        });
    };

    const handleChange = (e) => {
        const {name, value, file, preview} = e.target;

        if (name === "logo") {
            setForm(prev => ({
                ...prev,
                logo: file,
                preview: preview
            }));
            return;
        }

        setForm(prev => ({
            ...prev,
            [name]: value
        }));
    };


    return (
        <div className="w-full flex flex-col gap-6 p-2">
            <div className="flex flex-row gap-4">
                <label className="text-lg font-semibold text-text-6/90">
                    {sellerDetails?.restaurant?.name}
                </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">


                <div className="w-full flex flex-col gap-6 justify-start items-center">

                    <strong className="text-xl font-bold text-text-6">
                        جزئیات اطلاعات فروشگاه
                    </strong>

                    <form className="w-8/10 flex flex-col gap-6" ref={formRef} onSubmit={submitHandler}>

                        <ImageInput name="logo" preview={form.preview} onChange={handleChange}/>

                        <FloatingTextInput
                            name="name"
                            value={form.name ?? ""}
                            label="نام رستوران"
                            onChange={handleChange}
                            disabled={true}
                        ></FloatingTextInput>

                        <FloatingTextInput
                            value={form.phoneNumber ?? ""}
                            name="phoneNumber"
                            label="شماره تماس"
                            onChange={handleChange}
                            placeholder="09..."
                        ></FloatingTextInput>


                        <FloatingTextAreaInput
                            value={form.about ?? ""}
                            name="about"
                            label="درباره رستوران"
                            onChange={handleChange}
                            minChars={0}
                            maxChars={1000}
                        ></FloatingTextAreaInput>

                        <button type={"submit"} className="bg-primary-default px-3 py-2 rounded-md text-text-6 font-bold">
                            ذخیره تغییرات
                        </button>
                    </form>
                </div>

                <div className="w-full flex flex-col gap-6 justify-center items-center">
                    <EditAddress address={sellerDetails.address} />
                </div>
            </div>
        </div>
    );
}
