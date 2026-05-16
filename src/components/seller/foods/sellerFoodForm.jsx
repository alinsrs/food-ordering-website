"use client";

import { useState, useEffect, useRef } from "react";
import Icon from "@mdi/react";
import { mdiImagePlusOutline } from "@mdi/js";
import {EDIT_FOOD_SELLER} from "@/lib/endPoints/endPoints";

export default function SellerFoodForm({
                                           mode = "create",
                                           initialData = {},
                                           restaurantId,
                                           menuId,
                                           categories = [],
                                           loading = false,
                                           setFormOpen,
                                           fetchFoods,
                                       }) {
    const [form, setForm] = useState({
        name: "",
        ingredients: "",
        price: "",
        discountPercent: "",
        stock: "",
        maxOrder: "",
        categoryId: "",
        status: "ENABLED",
        image: null,
        preview: null,
    });

    const formRef = useRef(null);
    const foodImageRef = useRef(null);

    useEffect(() => {
        if (mode === "edit" && initialData) {
            setForm({
                id: initialData.id || "",
                name: initialData.name || "",
                ingredients: initialData.ingredients || "",
                price: initialData.price || "",
                discountPercent: initialData.discountPercent || "",
                stock: initialData.stock || "",
                maxOrder: initialData.maxOrder || "",
                categoryId: initialData.categoryId || "",
                status: initialData.status || "ENABLED",
                image: null,
                preview: initialData.image,
            });
        }
    }, [mode, initialData]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === "image") {
            return;
        }

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleImage = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const previewUrl = URL.createObjectURL(file);

        setForm((prev) => ({
            ...prev,
            image: file,
            preview: previewUrl,
        }));
    };

    const handleSubmitEdit = async (e) => {
        e.preventDefault();
        if (!formRef.current || !initialData.id) {
            console.error("Form ref or initialData.id not available.");
            return;
        }

        const foodId = initialData.id;
        const formData = new FormData(formRef.current);
        formData.append("restaurantId", restaurantId);
        formData.append("menuId", menuId);

        if (!(form.image instanceof File)) {
            formData.delete("image");
        }

        try {
            await EDIT_FOOD_SELLER(restaurantId, menuId, foodId, formData);
            await fetchFoods();
            setFormOpen(false);
        } catch (error) {
            console.error("Error updating food:", error);
        }
    };

    const previewUrl = form.image instanceof File
        ? form.preview
        : form.preview
            ? process.env.NEXT_PUBLIC_MEDIA_URL + form.preview
            : null;

    return (
        <form
            ref={formRef}
            onSubmit={handleSubmitEdit}
            className="bg-background-1 p-6 rounded-xl space-y-6"
        >
            {/* Image Upload */}
            <div className="flex flex-col items-center gap-4 text-text-5">
                <label className="relative cursor-pointer bg-background-3 text-text-6 p-1 mx-auto rounded-md hover:bg-background-2 transition">
                    <input
                        type="file"
                        name="image"
                        ref={foodImageRef}
                        accept="image/*"
                        onChange={handleImage}
                        className="hidden"
                    />

                    {!previewUrl && <Icon path={mdiImagePlusOutline} size={3} />}

                    {previewUrl && (
                        <>
                            <img
                                src={previewUrl}
                                alt="preview"
                                className="w-28 aspect-square object-cover rounded-md border border-background-3"
                            />

                            <button
                                type="button"
                                onClick={(e) => {
                                    e.preventDefault();
                                    foodImageRef.current.value = null;
                                    setForm((prev) => ({
                                        ...prev,
                                        image: null,
                                        preview: null,
                                    }));
                                }}
                                className="absolute -top-2 -right-2 bg-red-500 text-white cursor-pointer w-6 h-6 rounded-full flex items-center justify-center text-sm shadow-md hover:bg-red-600"
                            >
                                ✕
                            </button>
                        </>
                    )}
                </label>

                برای
                {form.preview ? " تغییر " : " اضافه کردن "}
                تصویر ضربه بزنید.
            </div>

            {/* Name */}
            <div>
                <label className="block mb-2 text-text-6">نام غذا</label>
                <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full p-3 rounded-md bg-background-2 text-text-6 outline-none"
                    required
                />
            </div>

            {/* Category */}
            <div>
                <label className="block mb-2 text-text-6">دسته‌بندی</label>
                <select
                    name="categoryId"
                    value={form.categoryId}
                    onChange={handleChange}
                    className="w-full p-3 rounded-md bg-background-2 text-text-6 outline-none"
                    required
                >
                    <option value="">انتخاب دسته‌بندی</option>
                    {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                            {cat.title}
                        </option>
                    ))}
                </select>
            </div>

            {/* Ingredients */}
            <div>
                <label className="block mb-2 text-text-6">مواد اولیه</label>
                <textarea
                    name="ingredients"
                    value={form.ingredients}
                    onChange={handleChange}
                    rows={3}
                    className="w-full p-3 rounded-md bg-background-2 text-text-6 outline-none"
                />
            </div>

            {/* Price & Discount */}
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block mb-2 text-text-6">قیمت (تومان)</label>
                    <input
                        type="number"
                        name="price"
                        value={form.price}
                        onChange={handleChange}
                        className="w-full p-3 rounded-md bg-background-2 text-text-6 outline-none"
                        required
                        min="0"
                    />
                </div>

                <div>
                    <label className="block mb-2 text-text-6">تخفیف (%)</label>
                    <input
                        type="number"
                        name="discountPercent"
                        value={form.discountPercent}
                        onChange={handleChange}
                        className="w-full p-3 rounded-md bg-background-2 text-text-6 outline-none"
                        min="0"
                        max="100"
                    />
                </div>
            </div>

            {/* Stock & Max Order */}
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block mb-2 text-text-6">موجودی</label>
                    <input
                        type="number"
                        name="stock"
                        value={form.stock}
                        onChange={handleChange}
                        className="w-full p-3 rounded-md bg-background-2 text-text-6 outline-none"
                        required
                        min="0"
                    />
                </div>

                <div>
                    <label className="block mb-2 text-text-6">حداکثر سفارش</label>
                    <input
                        type="number"
                        name="maxOrder"
                        value={form.maxOrder}
                        onChange={handleChange}
                        className="w-full p-3 rounded-md bg-background-2 text-text-6 outline-none"
                        required
                        min="1"
                    />
                </div>
            </div>

            {/* Status */}
            <div>
                <label className="block mb-2 text-text-6">وضعیت</label>
                <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    className="w-full p-3 rounded-md bg-background-2 text-text-6 outline-none"
                >
                    <option value="ENABLED">فعال</option>
                    <option value="DISABLED">غیرفعال</option>
                </select>
            </div>

            {/* Submit */}
            <button
                disabled={loading}
                type="submit"
                className="bg-primary-default text-text-6 px-6 py-2 rounded-md cursor-pointer disabled:opacity-50"
            >
                {loading ? "در حال پردازش..." : mode === "edit" ? "ذخیره تغییرات" : "ایجاد غذا"}
            </button>
        </form>
    );
}
