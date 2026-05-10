"use client";

import {useState, useEffect, useRef} from "react";
import Icon from "@mdi/react";
import {mdiImagePlusOutline} from "@mdi/js";
import {ADD_NEW_CATEGORY, EDIT_CATEGORY} from "@/lib/endPoints/endPoints";


export default function CategoryForm({
                                         mode = "create", // "create" | "edit"
                                         initialData = {}, // equals to category details we were receiving in prop
                                         parents = [], loading = false, onSubmit, setFormOpen,
                                         setCategoriesList, fetchCategories,
                                     }) {
    const [form, setForm] = useState({
        title: "", about: "", parentId: "", status: "ENABLED", image: null, preview: null,
    });

    const formRef = useRef(null);
    const categoryImageRef = useRef(null);


    useEffect(() => {
        if (mode === "edit" && initialData) {
            setForm({
                id: initialData.id || "",
                title: initialData.title || "",
                about: initialData.about || "",
                parentId: initialData.parent || "",
                status: initialData.status || "ENABLED",

                image: null, // no File initially
                preview: initialData.image // <-- STRING from backend
            });
        }
    }, [mode, initialData]);


    const handleChange = (e) => {
        const {name, value, files} = e.target;

        if (name === "image") {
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
            ...prev, image: file,      // store File
            preview: previewUrl, // local preview
        }));
    };

    // CREATE SUBMIT
    const handleSubmitCreate = async (e) => {
        e.preventDefault();
        if (!formRef.current) return;

        const formData = new FormData(formRef.current);

        if (!form.image) {
            formData.delete("image");
        }

        try {
            await ADD_NEW_CATEGORY(formData);
            setFormOpen(false);
            await fetchCategories();
        } catch (error) {
            console.error(error);
        }
    };

    // EDIT SUBMIT
    const handleSubmitEdit = async (e) => {
        e.preventDefault();
        if (!formRef.current || !initialData.id) { // Ensure initialData and its ID exist
            console.error("Form ref or initialData._id not available.");
            return;
        }

        const categoryId = initialData.id; // Get the ID from initialData

        const formData = new FormData(formRef.current);

        // Send the image ONLY if a NEW file has been selected
        if (!(form.image instanceof File)) {
            formData.delete("image");
        }

        try {
            // Pass the categoryId to your API function
            await EDIT_CATEGORY(categoryId, formData);
            await fetchCategories();
            setFormOpen(false);
            // You might want to redirect or show a success message here
        } catch (error) {
            console.error("Error updating category:", error);
        }
    }

    // --------------------------------------------
    // PREVIEW URL FIX (THE IMPORTANT PART)
    // --------------------------------------------
    const previewUrl = form.image instanceof File ? form.preview // createObjectURL
        : form.preview ? process.env.NEXT_PUBLIC_MEDIA_URL + form.preview : null;


    return (<form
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

                {!previewUrl && (<Icon path={mdiImagePlusOutline} size={3}/>)}

                {previewUrl && (<>
                    <img
                        src={previewUrl}
                        alt="preview"
                        className="w-28 aspect-square object-cover rounded-md border border-background-3"
                    />

                    {/* Clear Button */}
                    <button
                        type="button"
                        onClick={(e) => {
                            e.preventDefault();
                            categoryImageRef.current.value = null;
                            setForm((prev) => ({
                                ...prev, image: null, preview: null
                            }));
                        }}
                        className="absolute -top-2 -right-2 bg-red-500 text-white cursor-pointer w-6 h-6 rounded-full flex items-center justify-center text-sm shadow-md hover:bg-red-600"
                    >
                        ✕
                    </button>
                </>)}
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
                {parents.map((p) => (<option key={p.id} value={p.id}>
                    {p.title}
                </option>))}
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
            {loading ? "در حال پردازش..." : mode === "edit" ? "ذخیره تغییرات" : "ایجاد دسته"}
        </button>
    </form>);
}