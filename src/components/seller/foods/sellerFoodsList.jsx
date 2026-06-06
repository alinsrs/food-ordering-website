"use client";

import {useEffect, useState} from "react";


import {getUrl} from "@/lib/helper";
import {
    SELLER_GET_FOODS,
} from "@/lib/endPoints/endPoints";


import Modal from "@/components/Modal";
import SellerFoodForm from "@/components/seller/foods/sellerFoodForm";

export default function SellerFoodsList({
                                            restaurantId,
                                            menuId,
                                            foods,
                                        }) {
    const truncate = (text, max = 60) => {
        if (!text) return "-";
        return text.length > max
            ? text.substring(0, max) + "..."
            : text;
    };

    console.log(restaurantId, menuId);

    const [selectedFood, setSelectedFood] = useState(null);
    const [formMode, setFormMode] = useState("");
    const [formOpen, setFormOpen] = useState(false);


    const editCategoryHandler = (category) => {
        setSelectedFood(category);
        setFormMode("edit");
        setFormOpen(true);
    };


    return (
        <div className="overflow-x-auto bg-background-1 rounded-xl shadow border border-background-3">
            <table className="w-full text-sm text-right">
                <thead className="bg-background-3 text-text-6">
                <tr>
                    <th className="p-4">ردیف</th>
                    <th className="p-4">عنوان</th>
                    <th className="p-4">تصویر</th>
                    <th className="p-4">درباره</th>
                    <th className="p-4">دسته والد</th>
                    <th className="p-4">وضعیت</th>
                    <th className="p-4 text-center">عملیات</th>
                </tr>
                </thead>

                <tbody>
                {foods.map((food, index) => (
                    <tr
                        key={food.id}
                        className="border-t border-background-3 bg-background-1 transition"
                    >
                        {/*counter*/}
                        <td className="p-4">
                            {index + 1}
                        </td>
                        {/* Title */}
                        <td className="p-4 font-medium text-text-6 min-w-24 md:min-w-30">
                            {food.title}
                        </td>

                        {/* Image */}
                        <td className="p-4 min-w-24 md:min-w-30">
                            {food.image ? (
                                <img
                                    src={getUrl(food.image)}
                                    alt={food.title}
                                    className="w-12 h-12 object-cover rounded-md border border-background-3"
                                />
                            ) : (
                                <span className="text-text-4">-</span>
                            )}
                        </td>

                        {/* About */}
                        <td className="p-4 text-text-6 min-w-50 md:min-w-30">
                            {truncate(food.about)}
                        </td>

                        {/* Parent */}
                        <td className="p-4 text-text-6 min-w-24 md:min-w-30">
                            {food.parentId || (
                                <span className="text-text-4">
                                    {food.parentId || '-'}
                                </span>
                            )}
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

                        {/* Actions */}
                        <td className="p-4 min-w-40 md:min-w-30">
                            <div className="flex items-center justify-center gap-2">

                                <button
                                    onClick={food.status === "DELETED" ? () => reActiveFood(food.id) : () => editCategoryHandler(food)}
                                    className="px-3 py-2 text-xs rounded-md bg-background-3 text-text-6"
                                >
                                    {food.status === "DELETED" ? "فعالسازی مجدد" : "ویرایش"}
                                </button>

                            </div>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>

            <Modal isOpen={formOpen}
                   onClose={() => {
                       setFormOpen(false);
                       setSelectedFood(null);
                   }}
                   title="دسته بندی"
                   className="max-w-md">
                <SellerFoodForm mode={formMode}
                                setFormOpen={setFormOpen}
                                key={selectedFood?.id}
                                initialData={selectedFood}
                ></SellerFoodForm>
            </Modal>
        </div>
    );
}