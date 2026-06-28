"use client"

import ProfileAddressCard from "@/components/cards/ProfileAddressCard";
import AddAddressButton from "@/components/address/addAddressButton";
import {useEffect, useState} from "react";
import {USER_GET_ADDRESSES} from "@/lib/endPoints/endPoints";

export default function userAddressesPage() {

    const [addressesData, setAddressesData] = useState([]);

    const getAddresses = async () => {
        try {
            await USER_GET_ADDRESSES().then(response => setAddressesData(response.data))

        } catch (error) {

        }
    }



    useEffect(() => {
        getAddresses();
    }, [])

    return (
        <div className="w-full p-4 gap-6 flex flex-col ">

            <h3 className="text-text-6 font-black text-xl">
                آدرس‌ها
            </h3>

            <div className="w-full flex justify-end">
                <AddAddressButton/>
            </div>


            <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {addressesData.map((addressData, index) => (
                    <div key={addressData.id} className="w-full flex items-center justify-center">
                        <div className="w-full h-full">
                            <ProfileAddressCard
                                addressData={addressData}
                                onSuccess={() => getAddresses()}
                            />
                        </div>
                    </div>
                ))}
            </div>

        </div>
    );
}
