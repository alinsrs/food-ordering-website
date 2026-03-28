"use client";

import {useState} from "react";
import Modal from "@/components/Modal";
import CategoryForm from "@/components/admin/category/CategoryForm";

export default function OpenFormButton() {

    const [formMode, setFormMode] = useState("");
    const [formOpen, setFormOpen] = useState(false);

    const createCategoryHandler = () => {
        setFormOpen(true);
        setFormMode("create")
    };
    return (
        <div>
            <button
                className="float-end px-3 py-2 bg-primary-default rounded-md text-text-6 cursor-pointer font-bold"
                onClick={createCategoryHandler}>
                افزودن دسته بندی
            </button>

            <Modal isOpen={formOpen}
                   onClose={() => {
                       setFormOpen(false);
                   }}
                   title="دسته بندی"
                   className="max-w-md">
                <CategoryForm mode={formMode}
                              key={"create"}
                ></CategoryForm>
            </Modal>
        </div>
    )
}