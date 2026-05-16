"use client";

import MenuSection from "@/components/admin/restaurants/menu/menuSection";
import React, {useEffect, useState} from "react";
import {GET_RESTAURANT_ADMIN} from "@/lib/endPoints/endPoints";

export default function AdminSellerPage({params}) {

    const {id} = React.use(params);

    const [restaurant, setRestaurant] = useState({});

    useEffect(() => {
        GET_RESTAURANT_ADMIN(id).then(response => {
            setRestaurant(response);
        })
    }, [])

    return (
        <div className="w-full">
            <div className="min-h-50 rounded-xl mx-auto flex flex-col p-6 gap-4">

                <h1 className="text-2xl font-bold text-text-6">
                    {restaurant.name}
                </h1>

                {/*restaurant details Section*/}
                <div className="w-full ">
                    <form>
                        {/* TODO */}
                    </form>
                </div>

                {/*restaurant menu*/}
                <div className="w-full">
                    <MenuSection restaurantId={id} />
                </div>

            </div>
        </div>
    );
}
