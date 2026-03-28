"use client";

import {useEffect, useState} from "react";
import {getUrl} from "@/lib/helper";

export default function RestaurantsList({
                                            restaurants,
                                            onEdit,
                                            onDelete,
                                            editRestaurantHandler,
                                        }) {


    const truncate = (text, max = 60) => {
        if (!text) return "-";
        return text.length > max
            ? text.substring(0, max) + "..."
            : text;
    };

    useEffect(() => {
        if (!restaurants) {
            throw new Error('اتصال اینترنت خود را چک کنید.')
        }
        if (restaurants.length === 0) {
            throw new Error('رستورانی وجود ندارد.')
        }
    }, []);


    return (
        <div className="overflow-x-auto w-full bg-background-1 rounded-xl shadow border border-background-3">
            <table className="w-full text-sm text-right">
                <thead className="bg-background-3 text-text-6">
                <tr>
                    <th className="p-4">ردیف</th>
                    <th className="p-4">نام</th>
                    <th className="p-4">لوگو</th>
                    <th className="p-4">درباره</th>
                    <th className="p-4">آدرس</th>
                    <th className="p-4">شماره تماس</th>
                    <th className="p-4">وضعیت</th>
                    <th className="p-4 text-center">عملیات</th>
                </tr>
                </thead>

                <tbody>
                {restaurants.map((restaurant, index) => (
                    <tr
                        key={restaurant.id}
                        className="border-t border-background-3 bg-background-1 transition"
                    >
                        {/*counter*/}
                        <td className="p-4">
                            {index + 1}
                        </td>
                        {/* Title */}
                        <td className="p-4 font-medium text-text-6 text-sm min-w-24 md:min-w-30">
                            {restaurant.title}
                        </td>

                        {/* Image */}
                        <td className="p-4 min-w-24 md:min-w-30">
                            {restaurant.image ? (
                                <img
                                    src={getUrl(restaurant.image)}
                                    alt={restaurant.title}
                                    className="w-12 h-12 object-cover rounded-md border border-background-3"
                                />
                            ) : (
                                <span className="text-text-4">-</span>
                            )}
                        </td>

                        {/* About */}
                        <td className="p-4 text-text-6 min-w-50">
                            {truncate(restaurant.about)}
                        </td>

                        {/* Address */}
                        <td className="p-4 text-text-6 min-w-50">
                            {restaurant.address || (
                                <span className="text-text-4">-</span>
                            )}
                        </td>

                        {/* Phone number */}
                        <td className="p-4 text-text-6">
                            {restaurant.phoneNumber || (
                                <span className="text-text-4">-</span>
                            )}
                        </td>

                        {/* Status */}
                        <td className="p-4">
                <span
                    className={`w-full px-3 py-2 rounded-full text-xs font-medium ${
                        restaurant.status === "active"
                            ? "bg-green-100 text-green-600"
                            : "bg-red-100 text-red-600"
                    }`}
                >
                  {restaurant.status === "active"
                      ? "فعال"
                      : "غیرفعال"}
                </span>
                        </td>

                        {/* Actions */}
                        <td className="p-4">
                            <div className="flex items-center justify-center gap-2">

                                <button
                                    onClick={() => editRestaurantHandler(restaurant)}
                                    className="px-3 py-2 text-xs rounded-md bg-background-3 text-text-6 hover:bg-background-4 transition cursor-pointer"
                                >
                                    ویرایش
                                </button>

                                <button
                                    className="px-3 py-2 text-xs rounded-md bg-primary-default/10 text-primary-default hover:bg-primary-default/20 transition cursor-pointer"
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