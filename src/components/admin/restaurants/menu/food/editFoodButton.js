"use client";

import Modal from "@/components/Modal";
import {useEffect, useRef, useState} from "react";
import ImageInput from "@/components/inputs/ImageInput";
import FloatingTextInput from "@/components/inputs/FloatingTextInput";
import FloatingTextAreaInput from "@/components/inputs/FloatingTextAreaInput";
import {EDIT_MENU_FOOD} from "@/lib/endPoints/endPoints";

export default function EditFoodButton({menuId, restaurantId, currentFood, categories, onUpdated}) {

    const formRef = useRef(null);

    const [modalOpen, setModalOpen] = useState(false);
    const [food, setFood] = useState({
        name: currentFood.name,
        price: currentFood.price,
        ingredients: currentFood.ingredients,
        status: currentFood.status,
        discountPercent: currentFood.discountPercent,
        maxOrder: currentFood.maxOrder,
        stock: currentFood.stock,
        image: null,
        preview: currentFood.image,
    });

    useEffect(() => {
        setFood({
            name: currentFood.name,
            categoryId: currentFood.categoryId || "",
            price: currentFood.price,
            ingredients: currentFood.ingredients,
            status: currentFood.status,
            discountPercent: currentFood.discountPercent,
            maxOrder: currentFood.maxOrder,
            stock: currentFood.stock,
            image: null,
            preview: currentFood.image,
        });
    }, [currentFood]);


    const handleChange = (e) => {
        const { name, value, file, preview } = e.target;
        if (name === "image") {
            setFood(prev => ({
                ...prev,
                image: file,
                preview: preview
            }));
            return;
        }

        setFood(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const submitHandler = async (e) => {
        e.preventDefault();

        const formData = new FormData(formRef.current);

        if (!(food.image instanceof File)) {
            formData.delete("image");
        }


        await EDIT_MENU_FOOD(restaurantId, menuId, currentFood.id, formData);

        setModalOpen(false);
        setFood({
            name: "",
            categoryId: "",
            price: "",
            discountPercent: "",
            ingredients: "",
            status: "",
            maxOrder: "",
            stock: "",
            image: null,
            preview: null
        });
        if (onUpdated) await onUpdated();
    };

    const closeModal = () => {
        setModalOpen(false);

    }
    return (
        <>
            <button className="bg-primary-default py-1.5 px-2 text-text-6 rounded-md" onClick={() => setModalOpen(true)}>
                ویرایش
            </button>

            <Modal isOpen={modalOpen} onClose={closeModal}>
                <div className="w-full">
                    <form className="flex flex-col gap-6" ref={formRef} onSubmit={submitHandler}>

                        <ImageInput name="image" preview={food.preview} onChange={handleChange}/>

                        <FloatingTextInput
                            name="name"
                            label="نام غذا"
                            placeholder="نام غذا"
                            value={food.name}
                            onChange={handleChange}
                        />

                        <select
                            name="categoryId"
                            value={food.categoryId}
                            onChange={handleChange}
                            className="w-full p-3 h-14 rounded-md bg-background-1 text-text-6 outline-none border-2 border-text-6"
                        >
                            {categories.map((category) => (
                                <option className="text-text-6" key={category.id}
                                        value={category.id}>{category.title}</option>
                            ))}
                        </select>

                        <select
                            name="status"
                            value={food.status}
                            onChange={handleChange}
                            className="w-full p-3 h-14 rounded-md bg-background-1 text-text-6 outline-none border-2 border-text-6"
                        >
                            <option className="text-text-6" value="ENABLED">فعال</option>
                            <option className="text-text-6" value="DISABLED">غیر فعال</option>
                        </select>

                        <FloatingTextAreaInput
                            name="ingredients"
                            label="ترکیبات"
                            placeholder="مثلا : سوسیس، قارچ، گوجه و..."
                            value={food.ingredients}
                            onChange={handleChange}
                        />

                        <FloatingTextInput
                            name="price"
                            label="قیمت"
                            placeholder="قیمت را به تومان وارد کنید"
                            value={food.price}
                            onChange={handleChange}
                        />

                        <FloatingTextInput
                            name="discountPercent"
                            label="درصد تخفیف"
                            placeholder="درصد را به صورت عددی بدون هیچ علامتی وارد کنید"
                            value={food.discountPercent}
                            onChange={handleChange}
                        />

                        <FloatingTextInput
                            name="maxOrder"
                            label="حداکثر تعداد سفارش"
                            placeholder="مقدار عددی وارد کنید"
                            value={food.maxOrder}
                            onChange={handleChange}
                        />

                        <FloatingTextInput
                            name="stock"
                            label="تعداد"
                            placeholder="مقدار عددی وارد کنید"
                            value={food.stock}
                            onChange={handleChange}
                        />

                        <button
                            type="submit"
                            className="bg-primary-default text-text-6 font-bold rounded-md px-4 py-3"
                        >
                            افزودن غذا
                        </button>
                    </form>
                </div>
            </Modal>
        </>
    )
}