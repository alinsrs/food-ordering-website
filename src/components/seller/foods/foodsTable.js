"use client";

import {useEffect, useState} from "react";
import { getUrl } from "@/lib/helper";
import Modal from "@/components/Modal";
import SellerFoodForm from "@/components/seller/foods/sellerFoodForm";
import {SELLER_GET_CATEGORIES} from "@/lib/endPoints/endPoints";

export default function FoodsTable({ foods = [], restaurantId, menuId, fetchFoods}) {
    const [selectedFood, setSelectedFood] = useState(null);
    const [formMode, setFormMode] = useState("");
    const [formOpen, setFormOpen] = useState(false);
    const [categories, setCategories] = useState([]);

    const truncate = (text, max = 60) => {
        if (!text) return "-";
        return text.length > max ? text.substring(0, max) + "..." : text;
    };

    const getCategories = () => {
        SELLER_GET_CATEGORIES().then(res => {
            setCategories(res.data);
        })
    }

    useEffect(() => {
        getCategories();
    }, [])

    const editFoodHandler = (food) => {
        setSelectedFood(food);
        setFormMode("edit");
        setFormOpen(true);
    };

    const formatPrice = (price) => {
        return new Intl.NumberFormat("fa-IR").format(price) + " تومان";
    };

    return (
        <>
            <div className="overflow-x-auto bg-background-1 rounded-xl shadow border border-background-3">
                <table className="w-full text-sm text-right">
                    <thead className="bg-background-3 text-text-6">
                    <tr>
                        <th className="p-4">ردیف</th>
                        <th className="p-4">نام</th>
                        <th className="p-4">تصویر</th>
                        <th className="p-4">مواد اولیه</th>
                        <th className="p-4">قیمت</th>
                        <th className="p-4">تخفیف</th>
                        <th className="p-4">موجودی</th>
                        <th className="p-4">حداکثر سفارش</th>
                        <th className="p-4">وضعیت</th>
                        <th className="p-4 text-center">عملیات</th>
                    </tr>
                    </thead>

                    <tbody>
                    {foods.length === 0 ? (
                        <tr>
                            <td colSpan="9" className="p-8 text-center text-text-4">
                                غذایی در این دسته وجود ندارد
                            </td>
                        </tr>
                    ) : (
                        foods.map((food, index) => (
                            <tr
                                key={food.id}
                                className="border-t border-background-3 bg-background-1 transition"
                            >
                                <td className="p-4">{index + 1}</td>

                                <td className="p-4 font-medium text-text-6 min-w-24">
                                    {food.name}
                                </td>

                                <td className="p-4 min-w-24">
                                    {food.image ? (
                                        <img
                                            src={getUrl(food.image)}
                                            alt={food.name}
                                            className="w-12 h-12 object-cover rounded-md border border-background-3"
                                        />
                                    ) : (
                                        <span className="text-text-4">-</span>
                                    )}
                                </td>

                                <td className="p-4 text-text-6 min-w-50">
                                    {truncate(food.ingredients)}
                                </td>

                                <td className="p-4 text-text-6 min-w-24">
                                    {formatPrice(food.price)}
                                </td>

                                <td className="p-4 text-text-6">
                                    {food.discountPercent ? (
                                        <span className="text-green-600">
                                                {food.discountPercent}%
                                            </span>
                                    ) : (
                                        "-"
                                    )}
                                </td>

                                <td className="p-4 text-text-6">
                                    {food.stock}
                                </td>

                                <td className="p-4 text-text-6">
                                    {food.maxOrder}
                                </td>

                                <td className="p-4 min-w-24">
                                        <span
                                            className={`px-3 py-2 rounded-full text-xs ${
                                                food.status === "ENABLED"
                                                    ? "bg-green-100 text-green-600"
                                                    : food.status === "DISABLED"
                                                        ? "bg-yellow-100 text-yellow-600"
                                                        : "bg-red-100 text-red-600"
                                            }`}
                                        >
                                            {food.status === "ENABLED"
                                                ? "فعال"
                                                : food.status === "DISABLED"
                                                    ? "غیرفعال"
                                                    : "حذف شده"}
                                        </span>
                                </td>

                                <td className="p-4 min-w-40">
                                    <div className="flex items-center justify-center gap-2">
                                        <button
                                            onClick={() => editFoodHandler(food)}
                                            className="px-3 py-2 text-xs rounded-md bg-background-3 text-text-6 hover:bg-background-4"
                                        >
                                            ویرایش
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))
                    )}
                    </tbody>
                </table>
            </div>

            <Modal
                isOpen={formOpen}
                onClose={() => {
                    setFormOpen(false);
                    setSelectedFood(null);
                }}
                title="ویرایش غذا"
                className="max-w-md"
            >
                <SellerFoodForm
                    mode={formMode}
                    setFormOpen={setFormOpen}
                    key={selectedFood?.id}
                    initialData={selectedFood}
                    restaurantId={restaurantId}
                    menuId={menuId}
                    categories={categories}
                    fetchFoods={fetchFoods}
                />
            </Modal>
        </>
    );
}
