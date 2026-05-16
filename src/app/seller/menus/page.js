"use client";

import Link from "next/link";

import {useEffect, useState} from "react";
import {usePathname} from "next/navigation";


import {getUrl} from "@/lib/helper";
import {GET_SELLERS_MENU} from "@/lib/endPoints/endPoints";
import AddMenuButton from "@/components/seller/addMenuButton";
import {useSelector} from "react-redux";

export default function SellerMenuPage() {

    const [menus, setMenus] = useState([]);
    const currentUser = useSelector((state) => state.seller.currentUser);
    const restaurantId = useSelector((state) => state.seller.restaurantId);
    const currentPath =    usePathname();

    const getMenus = (restaurantId) => {
        if (!restaurantId) return;

        GET_SELLERS_MENU(restaurantId).then((res) => {
            setMenus(res.data);
        });
    };

    const onSuccess = () => {
        getMenus(restaurantId);
    }

    useEffect(() => {
        if (restaurantId) {
            getMenus(restaurantId);
        }
    }, [restaurantId]);


    return (
        <div className="w-full flex flex-col gap-6 p-2">
            <div className="w-full flex flex-row justify-start">
                <h2 className="text-text-6 text-2xl font-bold">
                    منو ها
                </h2>
            </div>

            <div className="w-full">
                <AddMenuButton
                    restaurantId={restaurantId}
                    mode="create"
                    initialData={null}
                    onSuccess={() => onSuccess()}
                />
            </div>

            <div className="w-full overflow-x-auto bg-background-1 rounded-xl shadow border border-background-3">
                <table className="w-full text-sm text-right">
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
                        <tr key={menu.id}
                            className="border-t border-background-3 bg-background-1 transition">
                            {/*counter*/}
                            <td className="p-4">
                                {index + 1}
                            </td>
                            {/* Title */}
                            <td className="p-4 font-medium text-text-6 min-w-24 md:min-w-30">
                                <Link href={`${currentPath}/${menu.id}`}>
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
                            <td className="p-4">
                                <div className="flex items-center justify-center gap-2">

                                    <AddMenuButton
                                        mode="edit"
                                        onSuccess={() => onSuccess()}
                                        restaurantId={restaurantId}
                                        menuId={menu.id}
                                        initialData={menu}
                                    />

                                </div>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
