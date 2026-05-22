"use client";

import Link from "next/link";
import {usePathname, useRouter} from "next/navigation";
import {useDispatch} from "react-redux";
import {setIsAuthenticated} from "@/store/slices/authSlice";

export default function SellerAsideMenu() {

    const currentPath = usePathname()
    const router = useRouter();
    const dispatch = useDispatch();


    const logout = () => {
        if (!confirm("آیا مطمئن هستید؟")) return;

        localStorage.removeItem('token');
        dispatch(setIsAuthenticated(false));

        router.push('/');
        router.refresh();
    }

    return (
        <aside className="w-full h-full flex flex-col p-4 overflow-x-hidden">
            <h2 className="text-xl bg-background-3 text-text-6 font-bold p-3 rounded-md whitespace-nowrap">
                پنل فروشنده
            </h2>
            <nav>
                <ul className="flex flex-col w-full min-w-max">
                    <li className={`p-4 w-full border-b cursor-pointer group transition ease-in-out`}
                    >
                        <Link href="/seller/"
                              className={`transition ease-in-out group-hover:scale-x-105 ${currentPath === '/seller' ? 'mr-4 font-bold' : ''}`}>
                            داشبورد
                        </Link>
                    </li>
                    <li className={`p-4 border-b cursor-pointer group transition ease-in-out`}
                    >
                        <Link href="/seller/orders"
                              className={`transition ease-in-out group-hover:scale-x-105 ${currentPath.includes('orders') ? 'mr-4 font-bold' : ''}`}>
                            سفارش ها
                        </Link>
                    </li>

                    
                    <li className={`p-4 border-b cursor-pointer group transition ease-in-out`}
                    >
                        <Link href="/seller/menus"
                              className={`transition ease-in-out group-hover:scale-x-105 ${currentPath.includes('menus') ? 'mr-4 font-bold' : ''}`}>
                            منو ها
                        </Link>
                    </li>

                    <li className={`p-4 border-b cursor-pointer group transition ease-in-out`}
                    >
                        <Link href="/seller/details"
                              className={`transition ease-in-out group-hover:scale-x-105 ${currentPath.includes('details') ? 'mr-4 font-bold' : ''}`}>
                            جزئیات
                        </Link>
                    </li>

                    <li className={`p-4 cursor-pointer group transition ease-in-out`}
                    >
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