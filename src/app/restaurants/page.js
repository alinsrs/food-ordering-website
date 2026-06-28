"use client"

import RestaurantsListCard from "@/components/restaurants/restaurantsListCard";
import {useEffect, useState} from "react";
import {GET_RESTAURANTS_UI} from "@/lib/endPoints/endPoints";

export default function RestaurantsListPage() {

    const [restaurants, setRestaurants] = useState([]);

    const fetchRestaurants = async () => {
        GET_RESTAURANTS_UI().then(res => setRestaurants(res.data));
    }

    useEffect(() => {
        fetchRestaurants();
    }, [])

    return (
        <div>
            <div className="w-full max-w-480 mx-auto flex justify-center items-center">
                <div className="flex flex-col gap-10 w-8/10">
                    <div>
                        <h2 className="text-2xl text-text-6 font-bold">
                            لیست رستوران ها
                        </h2>
                    </div>
                    <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        <RestaurantsListCard restaurants={restaurants}> </RestaurantsListCard>
                    </div>
                </div>

            </div>
        </div>
    );
}
