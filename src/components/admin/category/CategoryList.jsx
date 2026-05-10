"use client";

import {useEffect, useState} from "react";


import {getUrl} from "@/lib/helper";
import {
    DELETE_CATEGORY,
    DELETE_RESTAURANT,
    EDIT_CATEGORY,
    EDIT_RESTAURANTS,
    GET_CATEGORIES
} from "@/lib/endPoints/endPoints";


import Modal from "@/components/Modal";
import CategoryForm from "@/components/admin/category/CategoryForm";

export default function CategoryList({}) {
    const truncate = (text, max = 60) => {
        if (!text) return "-";
        return text.length > max
            ? text.substring(0, max) + "..."
            : text;
    };

    const [categoriesList, setCategoriesList] = useState([])
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [formMode, setFormMode] = useState({});
    const [formOpen, setFormOpen] = useState(false);


    const fetchCategories = async () => {
        const data = await GET_CATEGORIES();
        setCategoriesList(data.data);
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const reActiveCategory = async (categoryId) => {
        if (!confirm("آیا مطمئن هستید؟")) return;

        const formData = new FormData();
        formData.append("status", "ENABLED");

        await EDIT_CATEGORY(categoryId, formData);
        fetchCategories();
    }

    const deleteCategoryHandler = async (categoryId) => {
        if (!confirm("آیا مطمئن هستید؟")) return;

        await DELETE_CATEGORY(categoryId);
        fetchCategories();
    };


    const editCategoryHandler = (category) => {
        setSelectedCategory(category);
        setFormMode("edit");
        setFormOpen(true);
    };


    return (
        <div className="overflow-x-auto bg-background-1 rounded-xl shadow border border-background-3">
            <table className="w-full text-sm text-right">
                <thead className="bg-background-3 text-text-6">
                <tr>
                    <th className="p-4">ردیف</th>
                    <th className="p-4">عنوان</th>
                    <th className="p-4">تصویر</th>
                    <th className="p-4">درباره</th>
                    <th className="p-4">دسته والد</th>
                    <th className="p-4">وضعیت</th>
                    <th className="p-4 text-center">عملیات</th>
                </tr>
                </thead>

                <tbody>
                {categoriesList.map((cat, index) => (
                    <tr
                        key={cat.id}
                        className="border-t border-background-3 bg-background-1 transition"
                    >
                        {/*counter*/}
                        <td className="p-4">
                            {index + 1}
                        </td>
                        {/* Title */}
                        <td className="p-4 font-medium text-text-6 min-w-24 md:min-w-30">
                            {cat.title}
                        </td>

                        {/* Image */}
                        <td className="p-4 min-w-24 md:min-w-30">
                            {cat.image ? (
                                <img
                                    src={getUrl(cat.image)}
                                    alt={cat.title}
                                    className="w-12 h-12 object-cover rounded-md border border-background-3"
                                />
                            ) : (
                                <span className="text-text-4">-</span>
                            )}
                        </td>

                        {/* About */}
                        <td className="p-4 text-text-6 min-w-50 md:min-w-30">
                            {truncate(cat.about)}
                        </td>

                        {/* Parent */}
                        <td className="p-4 text-text-6 min-w-24 md:min-w-30">
                            {cat.parentId || (
                                <span className="text-text-4">
                                    {cat.parentId || '-'}
                                </span>
                            )}
                        </td>

                        {/* Status */}
                        <td className="p-4 min-w-24 md:min-w-30">
                            <span
                                className={`px-3 py-2 rounded-full text-xs ${
                                    cat.status === "ENABLED"
                                        ? "bg-green-100 text-green-600"
                                        : cat.status === "DISABLED" ? "bg-yellow-100 text-yellow-600"
                                            : "bg-red-100 text-red-600"
                                }`}
                            >
                                {cat.status === "ENABLED" ? "فعال" : cat.status === "DISABLED" ? "غیرفعال" : "حذف شده"}
                            </span>
                        </td>

                        {/* Actions */}
                        <td className="p-4 min-w-40 md:min-w-30">
                            <div className="flex items-center justify-center gap-2">

                                <button
                                    onClick={cat.status === "DELETED" ? () => reActiveCategory(cat.id) : () => editCategoryHandler(cat)}
                                    className="px-3 py-2 text-xs rounded-md bg-background-3 text-text-6"
                                >
                                    {cat.status === "DELETED" ? "فعالسازی مجدد" : "ویرایش"}
                                </button>

                                <button
                                    className="px-3 py-2 text-xs rounded-md bg-primary-default/10 text-primary-default hover:bg-primary-default/20 transition cursor-pointer"
                                    onClick={() => deleteCategoryHandler(cat.id)}
                                >
                                    حذف
                                </button>

                            </div>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>

            <Modal isOpen={formOpen}
                   onClose={() => {
                       setFormOpen(false);
                       setSelectedCategory(null);
                   }}
                   title="دسته بندی"
                   className="max-w-md">
                <CategoryForm mode={formMode}
                              setFormOpen={setFormOpen}
                              setCategoriesList={setCategoriesList}
                              fetchCategories={fetchCategories}
                              key={selectedCategory?.id}
                              initialData={selectedCategory}
                ></CategoryForm>
            </Modal>
        </div>
    );
}