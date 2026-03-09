"use client";

import {useState, useEffect} from "react";
import Icon from "@mdi/react";
import {mdiImagePlusOutline} from "@mdi/js";
import {getUrl} from "@/lib/helper";


export default function restaurantsForm({
                                            mode = "create", // "create" | "edit"
                                            initialData = {},
                                            loading = false,
                                            onSubmit,
                                        }) {
    const [form, setForm] = useState({
        title: "",
        about: "",
        address: "",
        phoneNumber: "",
        status: "active",
        image: null,
        preview: null,
    });

    // Fill form when editing
    useEffect(() => {
        if (mode === "edit" && initialData) {
            setForm({
                title: initialData.title || "",
                about: initialData.about || "",
                address: initialData.address || "",
                phoneNumber: initialData.phoneNumber || "",
                status: initialData.status || "active",
                image: null,
                preview: initialData.image || null,
            });
        }
    }, [mode, initialData]);

    const handleChange = (e) => {
        const {name, value} = e.target;
        setForm((prev) => ({...prev, [name]: value}));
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

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit?.(form);
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-background-1 p-6 rounded-xl space-y-6"
        >
            {/* Image Upload */}
            <div className="flex flex-col items-center justify-center gap-4 text-text-5">
                <label
                    className="relative cursor-pointer bg-background-3 text-text-6 p-1 mx-auto rounded-md hover:bg-background-2 transition">

                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImage}
                        className="hidden"
                    />

                    {!form.preview && (
                        <Icon path={mdiImagePlusOutline} size={3}/>
                    )}

                    {form.preview && (
                        <>
                            <img
                                src={getUrl(form.preview)}
                                alt={form.title}
                                className="w-28 aspect-square object-cover rounded-md border border-background-3"
                            />

                            {/* Clear Button */}
                            <button
                                type="button"
                                onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    setForm({...form, preview: null, image: null});
                                }}
                                className="absolute -top-2 -right-2 bg-red-500 text-white cursor-pointer w-6 h-6 rounded-full
                                flex items-center justify-center text-sm shadow-md hover:bg-red-600"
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

            {/* Title */}
            <div>
                <label className="block mb-2 text-text-6">نام</label>
                <input
                    type="text"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    className="w-full p-3 rounded-md bg-background-2 text-text-6 outline-none"
                    required
                />
            </div>

            {/* Phone */}
            <div>
                <label className="block mb-2 text-text-6">شماره تماس</label>
                <input
                    type="text"
                    name="phoneNumber"
                    value={form.phoneNumber}
                    onChange={handleChange}
                    className="w-full p-3 rounded-md bg-background-2 text-text-6 outline-none"
                    required
                />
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
                    <option value="active">فعال</option>
                    <option value="inactive">غیرفعال</option>
                </select>
            </div>

            {/* Address */}
            <div>
                <label className="block mb-2 text-text-6">آدرس</label>
                <textarea
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    rows={4}
                    className="w-full p-3 rounded-md bg-background-2 text-text-6 outline-none"
                />
            </div>


            {/* About */}
            <div>
                <label className="block mb-2 text-text-6">درباره</label>
                <textarea
                    name="about"
                    value={form.about}
                    onChange={handleChange}
                    rows={4}
                    className="w-full p-3 rounded-md bg-background-2 text-text-6 outline-none"
                />
            </div>


            {/* Submit */}
            <button
                disabled={loading}
                className="bg-primary-default text-text-6 px-6 py-2 rounded-md cursor-pointer disabled:opacity-50 font-bold"
            >
                {loading
                    ? "در حال پردازش..."
                    : mode === "edit"
                        ? "ذخیره تغییرات"
                        : "ایجاد دسته"}
            </button>
        </form>
    );
}