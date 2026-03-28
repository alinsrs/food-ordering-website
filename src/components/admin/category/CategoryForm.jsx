"use client";

import {useState, useEffect, useRef} from "react";
import Icon from "@mdi/react";
import {mdiImagePlusOutline} from "@mdi/js";
import {getUrl} from "@/lib/helper";
import {ADD_NEW_CATEGORY, EDIT_CATEGORY} from "@/lib/endPoints/endPoints";


export default function CategoryForm({
                                         mode = "create", // "create" | "edit"
                                         initialData = {}, // equals to category details we were receiving in prop
                                         parents = [],
                                         loading = false,
                                         onSubmit,
                                     }) {
    const [form, setForm] = useState({
        title: "",
        about: "",
        parentId: "",
        status: "active",
        image: null,
        preview: null,
    });

    const formRef = useRef(null);
    const categoryImageRef = useRef(null);
    const [categoryImage, setCategoryImage] = useState("");

    // Fill form when editing
    useEffect(() => {
        if (mode === "edit" && initialData) {
            setForm({
                title: initialData.title || "",
                about: initialData.about || "",
                parent: initialData.parent || "",
                status: initialData.status || "active",
                image: null,
                preview: initialData.image || null,
            });
        }
    }, [mode, initialData]);



    // check what changes in form and write in it
    const handleChange = (e) => {
        const {name, value} = e.target;
        setForm((prev) => ({...prev, [name]: value}));
    };

    const handleSubmitCreate = async (e) => {
        e.preventDefault();

        if (!formRef.current) return;

        const formData = new FormData(formRef.current);
        if (!formData.get("image").size) {
            formData.delete("image");
        }

        try {
            await ADD_NEW_CATEGORY(formData);
        } catch (error) {
            console.error(error);
        }
    };

    const handleSubmitEdit = async (e) => {
        e.preventDefault();

        // to check form is not empty(null) -> if null prevent early
        if (!formRef.current) return;

        const formData = new FormData(formRef.current);

        for (const key in form) {

            if (key === 'preview') continue;

            // handling for the image file
            if (key === 'image') {
                // Send the file only if it actually changed
                if (!(form[key] instanceof File) && form[key] === initialData[key]) {
                    formData.delete(key);
                }
                continue;
            }

            // For every other key, compare to the original value
            if (form[key] === initialData[key]) {
                formData.delete(key);   // remove unchanged field
            }
        }

        try {
            await EDIT_CATEGORY(formData);
        } catch (error) {
            console.error(error);
        }
    };


    const handleCategoryImageChange = (e) => {
        if (e) {
            setCategoryImage(getUrl(e.target.files[0]));
        } else {
            setCategoryImage(getUrl(''))
            categoryImageRef.current.value = null;
        }
    }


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

    // const handleSubmit = (e) => {
    //     e.preventDefault();
    //     onSubmit?.(form);
    // };

    return (
        <form
            ref={formRef}
            onSubmit={(mode === "create" ? handleSubmitCreate : handleSubmitEdit)}
            className="bg-background-1 p-6 rounded-xl space-y-6"
        >
            {/* Image Upload */}
            <div className="flex flex-col items-center gap-4 text-text-5">
                <label
                    className="relative cursor-pointer bg-background-3 text-text-6 p-1 mx-auto rounded-md hover:bg-background-2 transition">

                    <input
                        type="file"
                        name="image"
                        ref={categoryImageRef}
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
                                alt="preview"
                                className="w-28 aspect-square object-cover rounded-md border border-background-3"
                            />

                            {/* Clear Button */}
                            <button
                                type="button"
                                onClick={(e) => {
                                    e.preventDefault();
                                    stopPropagation();
                                    handleCategoryImageChange(null)
                                    setCategoryImage(null);
                                    setForm({...form, preview: null, image: null});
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

            {/* Title */}
            <div>
                <label className="block mb-2 text-text-6">عنوان</label>
                <input
                    type="text"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    className="w-full p-3 rounded-md bg-background-2 text-text-6 outline-none"
                    required
                />
            </div>


            {/* Parent */}
            <div>
                <label className="block mb-2 text-text-6">دسته والد</label>
                <select
                    name="parentId"
                    value={form.parent}
                    onChange={handleChange}
                    className="w-full p-3 rounded-md bg-background-2 text-text-6 outline-none"
                >
                    <option value="">بدون والد</option>
                    {parents.map((p) => (
                        <option key={p.id} value={p.id}>
                            {p.title}
                        </option>
                    ))}
                </select>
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
                type={"submit"}
                className="bg-primary-default text-text-6 px-6 py-2 rounded-md cursor-pointer disabled:opacity-50"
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