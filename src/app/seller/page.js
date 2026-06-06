"use client";

import {useEffect, useState} from "react";
import {GET_CURRENT_USER} from "@/lib/endPoints/endPoints";

export default function SellerDashboardPage() {
    const [userDetails, setUserDetails] = useState({});

    useEffect(() => {
        GET_CURRENT_USER().then(data => {
            setUserDetails(data);
        })
    }, []);

    return (
        <div className="w-full flex flex-col">
            <h2 className="text-text-6 text-2xl font-bold">
                {
                    `             داشبوردِ    
                ${userDetails?.restaurant?.name}`
                }
            </h2>

        </div>
    );
}
