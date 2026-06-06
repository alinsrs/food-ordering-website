"use client";

import {useRouter} from "next/navigation";
import {useDispatch} from "react-redux";
import {setIsAuthenticated} from "@/store/slices/authSlice";

export default function AsideNav({activeView, onViewChanged}) {

    const router = useRouter();
    const dispatch = useDispatch();

    const logout = () => {
        if (!confirm("آیا مطمئن هستید؟")) return;

        localStorage.removeItem('token');
        dispatch(setIsAuthenticated(false));

        router.push("/")
    }

    return (
        <aside className="w-full h-full flex flex-col p-4 border-b md:border-b-0 md:border-l">
            <h2 className="text-xl bg-background-3 text-text-6 font-bold p-3 rounded-md whitespace-nowrap">
                پنل کاربری
            </h2>
            <nav>
                <ul className="flex flex-col">
                    <li className={`p-4 border-b cursor-pointer group transition ease-in-out`}
                        onClick={() => onViewChanged('dashboard')}>
                        <div
                            className={`transition ease-in-out group-hover:scale-x-105 ${activeView === 'dashboard' ? 'transform -translate-x-4 font-bold' : ''}`}>
                            داشبورد
                        </div>
                    </li>
                    <li className={`p-4 border-b cursor-pointer group transition ease-in-out`}
                        onClick={() => onViewChanged('profile')}>
                        <div
                            className={`transition ease-in-out group-hover:scale-x-105 ${activeView === 'profile' ? 'transform -translate-x-4 font-bold' : ''}`}>
                        پروفایل
                        </div>
                    </li>

                    <li className={`p-4 border-b cursor-pointer group transition ease-in-out`}
                        onClick={() => onViewChanged('orders')}>
                        <div
                            className={`transition ease-in-out group-hover:scale-x-105 ${activeView === 'orders' ? 'transform -translate-x-4 font-bold' : ''}`}>
                            سفارش‌ها
                        </div>
                    </li>

                    <li className={`p-4 border-b cursor-pointer group transition ease-in-out`}
                        onClick={() => onViewChanged('addresses')}>
                        <div
                            className={`transition ease-in-out group-hover:scale-x-105 ${activeView === 'addresses' ? 'transform -translate-x-4 font-bold' : ''}`}>
                            آدرس‌ها
                        </div>
                    </li>

                    <li className={`p-4 cursor-pointer group transition ease-in-out`}
                        onClick={logout}>
                        <div
                            className={`transition ease-in-out group-hover:scale-x-105 ${activeView === 'addresses' ? 'transform -translate-x-4 font-bold' : ''}`}>
                            خروج از حساب
                        </div>
                    </li>
                </ul>
            </nav>
        </aside>
    )
}