"use client";

import {getUrl} from "@/lib/helper";
import {DELETE_RESTAURANT, EDIT_RESTAURANTS} from "@/lib/endPoints/endPoints";
import Link from "next/link";

export default function RestaurantsList({
                                            restaurants,
                                            editRestaurantHandler,
                                            fetchRestaurants,
                                        }) {

    const truncate = (text, max = 60) => {
        if (!text) return "-";
        return text.length > max ? text.substring(0, max) + "..." : text;
    };

    const reActiveRestaurant = async (restaurantId) => {
        if (!confirm("آیا مطمئن هستید؟")) return;

        const formData = new FormData();
        formData.append("status", "ENABLED");

        await EDIT_RESTAURANTS(restaurantId, formData);
        fetchRestaurants();
    }

    const deleteRestaurantHandler = async (restaurantId) => {
        if (!confirm("آیا مطمئن هستید؟")) return;

        await DELETE_RESTAURANT(restaurantId);
        fetchRestaurants();
    };


    return (
        <div className="overflow-x-auto w-full bg-background-1 rounded-xl shadow border border-background-3">
            <table className="w-full text-sm text-right">

                <thead className="bg-background-3 text-text-6">
                <tr>
                    <th className="p-4">ردیف</th>
                    <th className="p-4">نام</th>
                    <th className="p-4">لوگو</th>
                    <th className="p-4">درباره</th>
                    <th className="p-4">شماره تماس</th>
                    <th className="p-4">وضعیت</th>
                    <th className="p-4 text-center">عملیات</th>
                </tr>
                </thead>

                <tbody>
                {restaurants.map((restaurant, index) => (
                    <tr
                        key={restaurant.id}
                        className="border-t border-background-3 bg-background-1"
                    >
                        <td className="p-4">{index + 1}</td>

                        <td className="p-4 font-medium text-text-6">
                            <Link href={`/admin/sellers/${restaurant.id}`}>
                                {restaurant.name}
                            </Link>
                        </td>

                        <td className="p-4">
                            {restaurant.logo ? (
                                <img
                                    src={getUrl(restaurant.logo)}
                                    className="w-12 h-12 object-cover rounded-md"
                                />
                            ) : (
                                "-"
                            )}
                        </td>

                        <td className="p-4">{truncate(restaurant.about)}</td>


                        <td className="p-4">{restaurant.phoneNumber || "-"}</td>

                        <td className="p-4">
                <span
                    className={`px-3 py-2 rounded-full text-xs ${
                        restaurant.status === "ENABLED"
                            ? "bg-green-100 text-green-600"
                            : restaurant.status === "DISABLED" ? "bg-yellow-100 text-yellow-600"
                                : "bg-red-100 text-red-600"
                    }`}
                >
                  {restaurant.status === "ENABLED" ? "فعال" : restaurant.status === "DISABLED" ? "غیرفعال" : "حذف شده"}
                </span>
                        </td>

                        <td className="p-4">
                            <div className="w-full h-full flex gap-4 items-center justify-center">
                                <button
                                    onClick={restaurant.status === "DELETED" ? () => reActiveRestaurant(restaurant.id) : () => editRestaurantHandler(restaurant)}
                                    className="px-3 py-2 text-xs rounded-md bg-background-3 text-text-6"
                                >
                                    {restaurant.status === "DELETED" ? "فعالسازی مجدد" : "ویرایش"}
                                </button>
                                <button
                                    className="px-3 py-2 text-xs rounded-md bg-primary-default/20 text-primary-default"
                                    onClick={() => deleteRestaurantHandler(restaurant.id)}
                                >
                                    حذف
                                </button>
                            </div>
                        </td>
                    </tr>
                ))}
                </tbody>

            </table>
        </div>
    );
}
