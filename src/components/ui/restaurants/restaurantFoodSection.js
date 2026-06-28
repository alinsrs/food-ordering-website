"use client"

import FoodCardInRestaurant from "@/components/cards/foodCardInRestaurant";
import {useEffect, useState} from "react";
import {GET_FOODS_BY_MENU_UI} from "@/lib/endPoints/endPoints";
import {toast} from "react-toastify";

export default function RestaurantFoodSection({restaurantSlug, menuSlug}) {

    const [foods, setFoods] = useState([]);

    const getFoods = async () => {
        GET_FOODS_BY_MENU_UI(restaurantSlug, menuSlug).then(response => {
            setFoods(response.data);
        }).catch(error => {
                toast.error('هیچ غذایی برای این منو یافت نشد')
            }
        )
    }

    useEffect(() => {
        getFoods();
    }, [menuSlug])

    return (
        <div className="w-full grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-6 place-items-center">
            {foods.map((food) => (
                <FoodCardInRestaurant food={food} key={food.id} />
            ))}
        </div>

    )
}