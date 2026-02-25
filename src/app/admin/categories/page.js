"use client";

import CategoryList from "@/components/admin/category/CategoryList";
import Modal from "@/components/Modal";
import CategoryForm from "@/components/admin/category/CategoryForm";
import {useState} from "react";

export default function AdminCategoriesPage() {

    const [formMode, setFormMode] = useState({});
    const [formOpen, setFormOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState(null);

    const createCategoryHandler = () => {
        setFormOpen(true);
        setFormMode("create")
    };

    const editCategoryHandler = (category) => {
        setSelectedCategory(category);
        setFormMode("edit");
        setFormOpen(true);
    };

    return (
        <div className="flex flex-col my-10 gap-4">
            <div className="w-[80%] mx-auto">
                <button
                    className="float-end px-3 py-2 bg-primary-default rounded-md text-text-6 cursor-pointer font-bold"
                    onClick={createCategoryHandler}>
                    افزودن دسته بندی
                </button>
            </div>
            <div className="mx-auto w-[80%]">
                <CategoryList editCategoryHandler={editCategoryHandler}
                              categories={[
                                  {
                                      id: 1,
                                      title: "فست فود",
                                      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjfS221lxU-G935jMHA_BhLy_13P6pnQ3MWA&s",
                                      about:
                                          "انواع غذاهای سریع و خوشمزه شامل برگر، پیتزا و ساندویچ.",
                                      parentId: null,
                                      status: "active",
                                  },
                                  {
                                      id: 2,
                                      title: "پیتزا",
                                      image: "https://p7.hiclipart.com/preview/56/985/252/pizza-margherita-sushi-pizza-pizza-delivery-pizza-thumbnail.jpg",
                                      about:
                                          "پیتزاهای ایتالیایی با مواد تازه و طعم خاص.",
                                      parentId: "فست فود",
                                      status: "inactive",
                                  },
                              ]}
                />
            </div>

            <Modal isOpen={formOpen}
                   onClose={() => {
                       setFormOpen(false);
                       setSelectedCategory(null);
                   }}
                   title="دسته بندی"
                   className="max-w-md">
                <CategoryForm mode={ formMode }
                              key={selectedCategory?.id || "create"}
                              initialData={selectedCategory}
                ></CategoryForm>
            </Modal>
        </div>
    );
}
