"use client";

import {useState, useEffect, useRef} from "react";
import {ADD_RESTAURANTS, EDIT_RESTAURANTS} from "@/lib/endPoints/endPoints";
import {getUrl} from "@/lib/helper";
import Icon from "@mdi/react";
import {mdiImagePlusOutline} from "@mdi/js";

export default function RestaurantsForm({
                                            mode = "create",
                                            initialData,
                                            loading = false,
                                            setFormOpen,
                                            refreshRestaurants,
                                        }) {

    const [form, setForm] = useState({
        name: "",
        about: "",
        phoneNumber: "",
        userPhoneNumber: "",
        status: "ENABLED",
        logo: null,
        preview: null,
    });

    const formRef = useRef(null);
    const imageRef = useRef(null);

    useEffect(() => {
        if (mode === "edit" && initialData) {
            setForm({
                name: initialData.name || "",
                about: initialData.about || "",
                userPhoneNumber: initialData.userPhoneNumber || "",
                phoneNumber: initialData.phoneNumber || "",
                status: initialData.status || "ENABLED",
                logo: null,
                preview: initialData.logo || null,
            });
        }
    }, [mode, initialData]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            if (mode === "create") {

                const data = JSON.stringify({name: form.name, userPhoneNumber: form.userPhoneNumber})

                await ADD_RESTAURANTS(data);

            } else {

                const formData = new FormData(formRef.current);

                if (!(form.logo instanceof File)) {
                    formData.delete("logo");
                }

                await EDIT_RESTAURANTS(initialData.id, formData);
            }

            await refreshRestaurants();
            setFormOpen(false);

        } catch (error) {
            console.error(error);
        }
    };


    const handleChange = (e) => {
        const {name, value, files} = e.target;

        if (name === "logo") {
            return;
        }

        setForm((prev) => ({
            ...prev, [name]: value,
        }));
    };

    const handleImage = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const previewUrl = URL.createObjectURL(file);

        setForm((prev) => ({
            ...prev, logo: file,      // store File
            preview: previewUrl, // local preview
        }));
    };

    const previewUrl =
        form.logo instanceof File
            ? form.preview
            : form.preview
                ? getUrl(form.preview)
                : null;

    return (
        <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="bg-background-1 p-6 rounded-xl space-y-6"
        >
            {/* Image Upload */}
            {mode !== 'create' && (<div className={`flex flex-col items-center gap-4 text-text-5 `}>
                    <label
                        className="relative cursor-pointer bg-background-3 text-text-6 p-1 mx-auto rounded-md hover:bg-background-2 transition">
                        <input
                            type="file"
                            name="logo"
                            ref={imageRef}
                            accept="image/*"
                            onChange={handleImage}
                            className="hidden"
                        />

                        {!previewUrl && (
                            <Icon path={mdiImagePlusOutline} size={3}/>
                        )}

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
                                        imageRef.current.value = null;

                                        setForm((prev) => ({
                                            ...prev,
                                            logo: null,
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
            )}


            {/* Name */}
            <div>
                <label className="block mb-2 text-text-6">نام</label>
                <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full p-3 rounded-md bg-background-2 text-text-6 outline-none"
                    required
                />
            </div>

            {/* UserPhoneNumber */}
            {mode === 'create' && (<div className={`${mode === 'create' ? 'block' : 'hidden'}`}>
                    <label className="block mb-2 text-text-6">شماره تماس کاربر</label>
                    <input
                        type="text"
                        name="userPhoneNumber"
                        onChange={handleChange}
                        value={form.userPhoneNumber}
                        className="w-full p-3 rounded-md bg-background-2 text-text-6 outline-none"
                        required
                    />
                </div>
            )}

            {/* Phone */}
            {mode !== 'create' && (<div>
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
            )
            }

            {/* Status */}
            {mode !== 'create' && (<div>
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
            )}

            {/* About */}
            {mode !== 'create' && (<div>
                <label className="block mb-2 text-text-6">درباره</label>
                <textarea
                    name="about"
                    value={form.about}
                    onChange={handleChange}
                    rows={4}
                    className="w-full p-3 rounded-md bg-background-2 text-text-6 outline-none"
                />
            </div>)}

            {/* Submit */}
            <button
                disabled={loading}
                type="submit"
                className="bg-primary-default text-text-6 px-6 py-2 rounded-md cursor-pointer disabled:opacity-50 font-bold"
            >
                {loading
                    ? "در حال پردازش..."
                    : mode === "edit"
                        ? "ذخیره تغییرات"
                        : "ایجاد رستوران"}
            </button>
        </form>
    );
}
