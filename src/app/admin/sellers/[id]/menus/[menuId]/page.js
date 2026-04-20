"use client";

import {useEffect, useState} from "react";

import {GET_MENUS_FOOD} from "@/lib/endPoints/endPoints";

export default function AdminMenuPage() {

    const [foods, setFoods] = useState([]);

    const fetchFoods = async (restaurantId, menuId) => {
        GET_MENUS_FOOD(restaurantId, menuId).then(foods => setFoods(foods));
    }

    useEffect(() => {
        fetchFoods();
    }, [])

    return (
        <>
            <div className="w-full">
                <div className="w-full overflow-x-auto rounded-xl border border-background-3">
                    <table className="min-w-max w-full bg-background-1 text-right">
                        <thead className="bg-background-3 text-text-6">
                        <tr>
                            <th className="p-4">ردیف</th>
                            <th className="p-4">نام غذا</th>
                            <th className="p-4">تصویر</th>
                            <th className="p-4">وضعیت</th>
                            <th className="p-4">قیمت</th>
                            <th className="p-4">قیمت فروش ویژه</th>
                            <th className="p-4 text-center">عملیات</th>
                        </tr>
                        </thead>

                        <tbody>

                        </tbody>
                    </table>
                </div>
            </div>
        </>
    )
}