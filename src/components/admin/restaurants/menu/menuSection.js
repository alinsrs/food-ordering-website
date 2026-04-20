"use client";

import {useEffect, useState} from "react";
import {
    DELETE_MENU,
    EDIT_MENU,
    GET_RESTAURANTS_MENUS
} from "@/lib/endPoints/endPoints";
import Modal from "@/components/Modal";
import MenuForm from "@/components/admin/restaurants/menu/menuForm";
import {getUrl} from "@/lib/helper";
import {usePathname} from "next/navigation";
import Link from "next/link";

export default function MenuSection({restaurantId}) {

    const [menus, setMenus] = useState([]);
    const [modalOpen, setModalOpen] = useState(false);
    const [mode, setMode] = useState("");
    const [menu, setMenu] = useState({});

    const currentPath = usePathname();

    const fetchMenus = async (restaurantId) => {
        const data = await GET_RESTAURANTS_MENUS("", restaurantId);
        setMenus(data.data);
    }

    useEffect(() => {
        fetchMenus(restaurantId);
    }, [modalOpen]);

    const createMenuHandler = (menu) => {
        setMenu(null)
        setMode("create")
        setModalOpen(true)
    }

    const editMenuHandler = (menu) => {
        setMenu(menu)
        setMode("edit");
        setModalOpen(true);
    }

    const reActiveMenuHandler = async (menuId, restaurantId) => {
        if (!confirm("آیا مطمئن هستید؟")) return;

        const formData = new FormData();
        formData.append("status", "ENABLED");

        await EDIT_MENU(menuId, restaurantId, formData);
        fetchMenus(restaurantId);
    }

    const deleteMenuHandler = async (menuId, restaurantId) => {
        if (!confirm("آیا مطمئن هستید؟")) return;

        await DELETE_MENU(menuId, restaurantId);
        fetchMenus(restaurantId);
    };

    return (
        <>
            <div className="w-full flex flex-col gap-6">
                <div className="w-full flex items-center justify-end">
                    <button className="bg-primary-default py-3 px-4 rounded-lg font-bold"
                            onClick={() => {
                                createMenuHandler(menu)
                            }}
                    >
                        افزودن منو
                    </button>
                </div>
                <div className="w-full overflow-x-auto rounded-xl border border-background-3">
                    <table className="min-w-max w-full bg-background-1 text-right">
                        <thead className="bg-background-3 text-text-6">
                        <tr>
                            <th className="p-4">ردیف</th>
                            <th className="p-4">نام منو</th>
                            <th className="p-4">تصویر</th>
                            <th className="p-4">وضعیت</th>
                            <th className="p-4 text-center">عملیات</th>
                        </tr>
                        </thead>

                        <tbody>
                        {menus.map((menu, index) => (
                            <tr
                                key={menu.id}
                                className="border-t border-background-3 bg-background-1 transition"
                            >
                                {/*counter*/}
                                <td className="p-4">
                                    {index + 1}
                                </td>
                                {/* Title */}
                                <td className="p-4 font-medium text-text-6 min-w-24 md:min-w-30">
                                    <Link href={`${currentPath}/menus/${menu.id}`}>
                                        {menu.name}
                                    </Link>
                                </td>

                                {/* Image */}
                                <td className="p-4 min-w-24 md:min-w-30">
                                    {menu.image ? (
                                        <img
                                            src={getUrl(menu.image)}
                                            alt={menu.name}
                                            className="w-12 h-12 object-cover rounded-md border border-background-3"
                                        />
                                    ) : (
                                        <span className="text-text-4">-</span>
                                    )}
                                </td>

                                {/* Status */}
                                <td className="p-4 min-w-24 md:min-w-30">
                            <span
                                className={`px-3 py-2 rounded-full text-xs ${
                                    menu.status === "ENABLED"
                                        ? "bg-green-100 text-green-600"
                                        : menu.status === "DISABLED" ? "bg-yellow-100 text-yellow-600"
                                            : "bg-red-100 text-red-600"
                                }`}
                            >
                                {menu.status === "ENABLED" ? "فعال" : menu.status === "DISABLED" ? "غیرفعال" : "حذف شده"}
                            </span>
                                </td>

                                {/* Actions */}
                                <td className="p-4 min-w-40 md:min-w-30">
                                    <div className="flex items-center justify-center gap-2">

                                        <button
                                            onClick={menu.status === "DELETED" ? () => reActiveMenuHandler(menu.id, restaurantId) : () => editMenuHandler(menu)}
                                            className="px-3 py-2 text-xs rounded-md bg-background-3 text-text-6"
                                        >
                                            {menu.status === "DELETED" ? "فعالسازی مجدد" : "ویرایش"}
                                        </button>

                                        <button
                                            className="px-3 py-2 text-xs rounded-md bg-primary-default/10 text-primary-default
                                             hover:bg-primary-default/20 transition cursor-pointer"
                                            onClick={() => deleteMenuHandler(menu.id, restaurantId)}
                                        >
                                            حذف
                                        </button>

                                    </div>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)}>
                <MenuForm
                    key={mode + (menu?.id || "new")}
                    restaurantId={restaurantId}
                    mode={mode}
                    initialData={menu}
                    onSuccess={() => {
                        fetchMenus(restaurantId);
                        setModalOpen(false);
                    }}
                    menu={menu}
                />

            </Modal>
        </>
    )
}
