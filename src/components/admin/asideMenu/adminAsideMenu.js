"use client";

import Link from "next/link";
import {redirect, usePathname} from "next/navigation";
import {useDispatch} from "react-redux";
import {setIsAuthenticated} from "@/store/slices/authSlice";
import {ADMIN_MAKE_SEED} from "@/lib/endPoints/endPoints";

export default function AdminAsideMenu() {

    const currentPath = usePathname()
    const dispatch = useDispatch();


    const logout = () => {
        if (!confirm("آیا مطمئن هستید؟")) return;

        localStorage.removeItem('token');

        dispatch(setIsAuthenticated(false));

        redirect("/")
    }

    const seedPost = () => {
        ADMIN_MAKE_SEED();
    }
    return (
        <aside className="w-full h-full flex flex-col p-4 overflow-x-hidden">
            <h2 className="text-xl bg-background-3 text-text-6 font-bold p-3 rounded-md whitespace-nowrap">
                پنل ادمین
            </h2>
            <nav>
                <ul className="flex flex-col w-full min-w-max">
                    <li className={`p-4 border-b cursor-pointer group transition ease-in-out`}
                    >
                        <Link href="/admin/"
                              className={`transition ease-in-out group-hover:scale-x-105 ${currentPath === '/admin' ? 'transform -translate-x-4 font-bold' : ''}`}>
                            داشبورد
                        </Link>
                    </li>
                    <li className={`p-4 border-b cursor-pointer group transition ease-in-out`}
                    >
                        <Link href="/admin/orders"
                              className={`transition ease-in-out group-hover:scale-x-105 ${currentPath.includes('orders') ? 'transform -translate-x-4 font-bold' : ''}`}>
                            سفارش ها
                        </Link>
                    </li>
                    <li className={`p-4 border-b cursor-pointer group transition ease-in-out`}
                    >
                        <Link href="/admin/categories"
                              className={`transition ease-in-out group-hover:scale-x-105 ${currentPath.includes('categories') ? 'transform -translate-x-4 font-bold' : ''}`}>
                            دسته بندی ها
                        </Link>
                    </li>

                    <li className={`p-4 border-b cursor-pointer group transition ease-in-out`}
                    >
                        <Link href="/admin/sellers"
                              className={`transition ease-in-out group-hover:scale-x-105 ${currentPath.includes('sellers') ? 'transform -translate-x-4 font-bold' : ''}`}>
                            فروشنده ها
                        </Link>
                    </li>
                    <li className={`p-4 border-b cursor-pointer group transition ease-in-out`}
                    >
                        <Link href="/admin/contactUs"
                              className={`transition ease-in-out group-hover:scale-x-105 ${currentPath.includes('contactUs') ? 'transform -translate-x-4 font-bold' : ''}`}>
                            درخواست های پشتیبانی
                        </Link>
                    </li>
                    <li className={`p-4 border-b cursor-pointer group transition ease-in-out`}
                    >
                        <Link href="/admin/profile"
                              className={`transition ease-in-out group-hover:scale-x-105 ${currentPath.includes('profile') ? 'transform -translate-x-4 font-bold' : ''}`}>
                            پروفایل
                        </Link>
                    </li>
                    <li className={`p-4 border-b cursor-pointer group transition ease-in-out`}
                    >
                        <Link href="/admin/users"
                              className={`transition ease-in-out group-hover:scale-x-105 ${currentPath.includes('users') ? 'transform -translate-x-4 font-bold' : ''}`}>
                            کاربران
                        </Link>
                    </li>
                    <li className={`p-4 border-b cursor-pointer group transition ease-in-out`}
                    >
                        <button onClick={seedPost}
                              className={`transition ease-in-out group-hover:scale-x-105 ${currentPath.includes('users') ? 'transform -translate-x-4 font-bold' : ''}`}>
                            کنف یکون
                        </button>
                    </li>
                    <li className="p-4 cursor-pointer group transition ease-in-out">
                        <button onClick={logout}
                                className={`transition ease-in-out group-hover:scale-x-105`}>
                            خروج از حساب
                        </button>
                    </li>
                </ul>
            </nav>
        </aside>
    )
}