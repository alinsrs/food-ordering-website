import Modal from "@/components/Modal";
import {useEffect, useRef, useState} from "react";
import FloatingTextInput from "@/components/inputs/FloatingTextInput";
import ImageInput from "@/components/inputs/ImageInput";
import {CREATE_MENU_FOOD, CREATE_NEW_FOOD_SELLER} from "@/lib/endPoints/endPoints";
import FloatingTextAreaInput from "@/components/inputs/FloatingTextAreaInput";

export default function SellerCreateFoodButton({restaurantId, menuId, categories, onSuccess}) {

    const [modalOpen, setModalOpen] = useState(false);

    const [form, setForm] = useState({
        name: "",
        price: "",
        ingredients: "",
        discountPercent: "",
        status: "",
        maxOrder: "",
        stock: "",
        image: null,
        preview: null
    });

    const formRef = useRef(null);

    const handleChange = (e) => {
        const {name, value, file, preview} = e.target;

        if (name === "image") {
            setForm(prev => ({
                ...prev,
                image: file,
                preview: preview
            }));
            return;
        }

        setForm(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const submitHandler = async (e) => {
        e.preventDefault();

        const formData = new FormData(formRef.current);

        formData.append("restaurantId", restaurantId);
        formData.append("menuId", menuId);

        await CREATE_NEW_FOOD_SELLER(restaurantId, menuId, formData).then(
            onSuccess
        )

        setModalOpen(false);
        setForm({
            name: "",
            categoryId: "",
            price: "",
            discountPercent: "",
            status: "",
            ingredients: "",
            maxOrder: "",
            stock: "",
            image: null,
            preview: null
        });
    };

    return (
        <>
            <button
                className="bg-primary-default rounded-md text-text-6 px-4 py-3"
                onClick={() => setModalOpen(true)}
            >
                افزودن غذا
            </button>

            <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)}>
                <div className="w-full">
                    <form className="flex flex-col gap-6" ref={formRef} onSubmit={submitHandler}>

                        <ImageInput name="image" preview={form.preview} onChange={handleChange}/>

                        <FloatingTextInput
                            name="name"
                            label="نام غذا"
                            placeholder="نام غذا"
                            value={form.name}
                            onChange={handleChange}
                        />

                        <select
                            name="categoryId"
                            value={form.categoryId}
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
                            value={form.status}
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
                            value={form.ingredients}
                            onChange={handleChange}
                        />

                        <FloatingTextInput
                            name="price"
                            label="قیمت"
                            placeholder="قیمت را به تومان وارد کنید"
                            value={form.price}
                            onChange={handleChange}
                        />

                        <FloatingTextInput
                            name="discountPercent"
                            label="درصد تخفیف"
                            placeholder="درصد را به صورت عددی بدون هیچ علامتی وارد کنید"
                            value={form.discountPercent}
                            onChange={handleChange}
                        />

                        <FloatingTextInput
                            name="maxOrder"
                            label="حداکثر تعداد سفارش"
                            placeholder="مقدار عددی وارد کنید"
                            value={form.maxOrder}
                            onChange={handleChange}
                        />

                        <FloatingTextInput
                            name="stock"
                            label="تعداد"
                            placeholder="مقدار عددی وارد کنید"
                            value={form.stock}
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
    );
}
