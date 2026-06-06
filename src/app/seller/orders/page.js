"use client";

import Link from "next/link";

import {getUrl} from "@/lib/helper";
import {useState} from "react";
import {usePathname} from "next/navigation";

export default function UserOrdersPage() {

    const [orders, setOrders] = useState([]);

    const currentPath = usePathname();


    return (
        <div className="w-full flex flex-col gap-6 p-2">
            <div className="w-full flex flex-row justify-start">
                <h2 className="text-text-6 text-2xl font-bold">
                    سفارش ها
                </h2>
            </div>

            <div className="w-full overflow-x-auto bg-background-1 rounded-xl shadow border border-background-3">
                <table className="w-full text-sm text-right">
                    <thead className="bg-background-3 text-text-6">
                    <tr>
                        <th className="p-4">ردیف</th>
                        <th className="p-4">شماره سفارش</th>
                        <th className="p-4">نام مشتری</th>
                        <th className="p-4">تاریخ</th>
                        <th className="p-4">زمان</th>
                        <th className="p-4">جمع مبلغ</th>
                        <th className="p-4">وضعیت</th>
                        <th className="p-4">عملیات</th>
                    </tr>
                    </thead>
                    <tbody>
                    {orders.map((order, index) => (
                        <tr key={order.id}
                            className="border-t border-background-3 bg-background-1 transition">
                            {/*counter*/}
                            <td className="p-4">
                                {index + 1}
                            </td>
                            {/* Title */}
                            <td className="p-4 font-medium text-text-6 min-w-24 md:min-w-30">
                                <Link href={`${currentPath}/orders/${order.id}`}>
                                    {order.name}
                                </Link>
                            </td>

                            {/* Image */}
                            <td className="p-4 min-w-24 md:min-w-30">
                                {order.image ? (
                                    <img
                                        src={getUrl(order.image)}
                                        alt={order.name}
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
                                    order.status === "ENABLED"
                                        ? "bg-green-100 text-green-600"
                                        : order.status === "DISABLED" ? "bg-yellow-100 text-yellow-600"
                                            : "bg-red-100 text-red-600"
                                }`}
                            >
                                {order.status === "ENABLED" ? "فعال" : order.status === "DISABLED" ? "غیرفعال" : "حذف شده"}
                            </span>
                            </td>

                            {/* Actions */}
                            <td className="p-4 min-w-40 md:min-w-30">
                                <div className="flex items-center justify-center gap-2">

                                    <button
                                        className="px-3 py-2 text-xs rounded-md bg-background-3 text-text-6"
                                    >
                                        {order.status === "DELETED" ? "فعالسازی مجدد" : "ویرایش"}
                                    </button>

                                    <button
                                        className="px-3 py-2 text-xs rounded-md bg-primary-default/10 text-primary-default
                                             hover:bg-primary-default/20 transition cursor-pointer"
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
    );
}
