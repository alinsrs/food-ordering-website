import ImageInput from "@/components/inputs/ImageInput";
import {useEffect, useRef, useState} from "react";
import {CREATE_RESTAURANTS_MENU, EDIT_MENU} from "@/lib/endPoints/endPoints";
import FloatingTextInput from "@/components/inputs/FloatingTextInput";

export default function MenuForm({
                                     restaurantId,
                                     mode = "create",
                                     initialData = {},
                                     onSuccess,
                                     menu,
                                 }) {

    const [form, setForm] = useState({
        id: "",
        name: "",
        image: null,
        preview: null,
        status: "",
    })

    useEffect(() => {
        if (mode === "edit" && initialData) {
            setForm({
                id: initialData.id || "",
                name: initialData.name || "",
                status: initialData.status || "ENABLED",

                image: null, // no File initially
                preview: initialData.image // <-- STRING from backend
            });
        }
    }, [mode, initialData]);


    const formRef = useRef(null);

    const createSubmitHandler = async (e) => {
        e.preventDefault();

        try {
            const formData = new FormData(formRef.current);
            await CREATE_RESTAURANTS_MENU(formData, restaurantId);
            onSuccess();
        } catch (error) {
            throw new Error(error);
        }
    };

    const editSubmitHandler = async (e, menuId, restaurantId) => {
        e.preventDefault();
        if (!formRef.current || !initialData.id) { // Ensure initialData and its ID exist
            console.error("Form ref or initialData._id not available.");
            return;
        }


        const formData = new FormData(formRef.current);

        // Send the image ONLY if a NEW file has been selected
        if (!(form.image instanceof File)) {
            formData.delete("image");
        }

        try {
            // Pass the categoryId to your API function
            await EDIT_MENU(menuId, restaurantId, formData);
            onSuccess();
            // You might want to redirect or show a success message here
        } catch (error) {
            console.error("Error updating Menu:", error);
        }
    }

    const handleChange = (e) => {
        const {name, value, file, preview} = e.target;

        if (name === "image") {
            setForm((prev) => ({
                ...prev,
                image: file,
                preview: preview
            }));
            return;
        }

        setForm((prev) => ({
            ...prev,
            [name]: value
        }));
    };


    return (
        <>
            {mode === "create" && (
                <form className="w-full flex flex-col gap-6" ref={formRef} onSubmit={createSubmitHandler}>
                    <div className="w-full flex justify-center items-center">
                        <ImageInput
                            name="image"
                            preview={form.preview}
                            onChange={handleChange}
                        />

                    </div>
                    <FloatingTextInput name="name"
                                       label="نام منو"
                                       value={form.name}
                                       onChange={handleChange}
                                       placeholder="مثلا : پیتزا‌ها، ساندویچ‌ها و..."
                                       isRequired={true}
                                       error="وارد کردن نام منو الزامیست"
                    />

                    <button type="submit" disabled={!form.name}
                            className="bg-primary-default rounded-md text-text-6 font-bold p-3">
                        ایجاد منو
                    </button>
                </form>
            )
            }

            {mode === "edit" && (
                <form className="w-full flex flex-col gap-6" ref={formRef}
                      onSubmit={(e) => editSubmitHandler(e, menu.id, restaurantId)}>
                    <div className="w-full flex justify-center items-center">
                        <ImageInput name="image"
                                    preview={form.preview}
                                    image={form.image}
                                    onChange={handleChange}/>
                    </div>
                    <FloatingTextInput name="name"
                                       label="نام منو"
                                       value={form.name}
                                       onChange={handleChange}
                                       placeholder="مثلا : پیتزا‌ها، ساندویچ‌ها و..."
                                       isRequired={true}
                                       error="وارد کردن نام منو الزامیست"
                    />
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

                    <button type="submit" disabled={!form.name}
                            className="bg-primary-default rounded-md text-text-6 font-bold p-3">
                        ایجاد تغییرات
                    </button>
                </form>
            )
            }
        </>
    )
}