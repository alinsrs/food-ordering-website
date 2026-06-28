"use client";

import React, {useEffect, useState} from "react";
import {
    DELETE_MENU_FOOD,
    GET_CATEGORIES,
    GET_MENU_FOOD,
    GET_RESTAURANT_ADMIN,
    GET_RESTAURANT_MENU_ADMIN
} from "@/lib/endPoints/endPoints";
import CreateFoodButton from "@/components/admin/restaurants/menu/food/createFoodButton";
import Image from "next/image";
import {getUrl} from "@/lib/helper";
import EditFoodButton from "@/components/admin/restaurants/menu/food/editFoodButton";

export default function AdminMenuPage({params}) {

    const {id: restaurantId, menuId} = React.use(params);


    const [foods, setFoods] = useState([]);
    const [categories, setCategories] = useState([]);
    const [restaurant, setRestaurant] = useState({});
    const [menu, setMenu] = useState({});

    const getCategories = () => {
        GET_CATEGORIES().then((res) => {
            setCategories(res.data);
        })
    }

    const deleteFood = (foodId) => {
        DELETE_MENU_FOOD(menuId, restaurantId, foodId).then(() => {
            fetchFoods()
        })
    }

    useEffect(() => {
        getCategories();
        GET_RESTAURANT_ADMIN(restaurantId).then((res) => {
            setRestaurant(res);
        })

        GET_RESTAURANT_MENU_ADMIN(restaurantId, menuId).then((res) => {
            setMenu(res)
        })
    }, []);

    const fetchFoods = async () => {
        const data = await GET_MENU_FOOD("", restaurantId, menuId);
        setFoods(data.data);
    };

    useEffect(() => {
        fetchFoods();
    }, []);

    return (
        <div className="w-full flex flex-col gap-6">

            <div className="w-full">
                <h1 className="text-2xl font-bold text-text-6">
                    {`${restaurant.name || ""} ${menu.name ? "|" : ""} ${menu.name || ""}`}
                </h1>
            </div>

            <div className="w-full flex justify-end p-2">
                <CreateFoodButton
                    menuId={menuId}
                    restaurantId={restaurantId}
                    categories={categories}
                />
            </div>

            <div className="w-full overflow-x-auto rounded-xl border border-background-3">
                <table className="w-full bg-background-1 text-right overflow-x-auto">
                    <thead className="bg-background-3 text-text-6">
                    <tr>
                        <th className="p-4">ردیف</th>
                        <th className="p-4">تصویر</th>
                        <th className="p-4">نام غذا</th>
                        <th className="p-4">ترکیبات</th>
                        <th className="p-4">وضعیت</th>
                        <th className="p-4">قیمت</th>
                        <th className="p-4">قیمت فروش ویژه</th>
                        <th className="p-4 text-center">عملیات</th>
                    </tr>
                    </thead>
                    <tbody>
                    {/* render foods */}
                    {foods.map((food, index) => (
                        <tr key={food.id}>
                            <td className="p-4">
                                {index + 1}
                            </td>

                            <td className="p-4">
                                <div className="relative aspect-square">
                                    <Image src={getUrl(food.image)} alt={food.name} fill></Image>
                                </div>
                            </td>

                            <td className="p-4">
                                {food.name}
                            </td>

                            <td className="p-4 whitespace-normal min-w-40 max-w-80">
                                {food.ingredients}
                            </td>

                            {/* Status */}
                            <td className="p-4 min-w-24 md:min-w-30">
                            <span
                                className={`px-3 py-2 rounded-full text-xs ${
                                    food.status === "ENABLED"
                                        ? "bg-green-100 text-green-600"
                                        : food.status === "DISABLED" ? "bg-yellow-100 text-yellow-600"
                                            : "bg-red-100 text-red-600"
                                }`}
                            >
                                {food.status === "ENABLED" ? "فعال" : food.status === "DISABLED" ? "غیرفعال" : "حذف شده"}
                            </span>
                            </td>

                            <td className="p-4">
                                {food.price}
                            </td>

                            <td className="p-4">
                                {food.price - (food.price * (food.discountPercent/100))}
                            </td>

                            <td className="p-4">
                                <div className="w-full flex gap-2">
                                    <EditFoodButton
                                        menuId={menuId}
                                        restaurantId={restaurantId}
                                        categories={categories}
                                        currentFood={food}
                                        onUpdated={fetchFoods}
                                    />

                                    <button
                                        className="bg-background-2 text-text-6 px-2 py-1 rounded-md" onClick={() => deleteFood(food.id)}>
                                        حذف
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
