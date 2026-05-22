"use client";

import {useEffect, useState} from "react";
import Link from "next/link";


import Icon from "@mdi/react";
import {mdiMagnify, mdiCartOutline, mdiAccountOutline, mdiMenu, mdiClose} from '@mdi/js';


import SearchField from "@/components/inputs/SearchField";
import Navigation from "@/components/header/navigation";
import {GET_CURRENT_USER} from "@/lib/endPoints/endPoints";
import {useRouter} from "next/navigation";
import {useDispatch, useSelector} from "react-redux";
import {setIsAuthenticated} from "@/store/slices/authSlice";
import {toast} from "react-toastify";


export default function Header({setAuthOpen}) {

    const [isOpen, setIsOpen] = useState(false);
    const [searchPhrase, setSearchPhrase] = useState("");
    const router = useRouter();

    const dispatch = useDispatch();
    const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

    const accountButtonHandler = async () => {
        if (isAuthenticated) {
            try {
                const user = await GET_CURRENT_USER();
                // Check if user object exists and has a role
                if (user && user.role) {
                    if (user.role === "ADMIN") router.push("/admin");
                    else if (user.role === "SELLER") router.push("/seller");
                    else router.push("/user");
                } else {
                    // Token might be expired/invalid on the server
                    localStorage.removeItem("token");
                    dispatch(setIsAuthenticated(false));
                    setAuthOpen(true);
                }
            } catch (error) {
                toast.error("Auth check failed", error);
                setAuthOpen(true);
            }
        } else {
            setAuthOpen(true);
        }
    }

    useEffect(() => {
        document.body.style.overflow = isOpen ? "hidden" : "auto";
    }, [isOpen]);

    return (
        <header className="w-full border-b bg-background-1">
            <div id="headerContainer"
                 className="w-full max-w-480 mx-auto px-4 md:px-12">
                <div className="grid grid-cols-3 items-center md:flex gap-4 h-16 md:justify-between">

                    {/* 🔹 Toggle (RIGHT in RTL) */}
                    <div className="flex justify-start md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)}>
                            <Icon path={mdiMenu} size={1} className="text-primary-default"/>
                        </button>
                    </div>

                    {/*logo*/}
                    <div id="logoContainer" className="flex items-center justify-center md:justify-start gap-4">
                        <a href="/">
                            <img
                                src="/log.webp"
                                alt="Logo"
                                className="w-10"
                            />
                        </a>
                    </div>

                    {/*menu - list*/}
                    <Navigation></Navigation>

                    {/*icons : login, search, cart*/}
                    <div id="actionsContainer" className="flex items-center justify-end gap-4">
                        <div className="hidden md:flex p-1.5 min-w-4 bg-primary-default/20 rounded-md">
                            <Icon path={mdiMagnify} size={0.9} className="text-primary-default cursor-pointer"/>
                        </div>
                        <div className="flex p-1.5 min-w-4 bg-primary-default/20 rounded-md">

                            <Icon path={mdiCartOutline} size={0.9} className="text-primary-default cursor-pointer"/>
                        </div>
                        <div className="flex p-1.5 min-w-4 aspect-square bg-primary-default/20 rounded-md">

                            <button onClick={accountButtonHandler}>
                                <Icon
                                    path={mdiAccountOutline}
                                    size={0.9}
                                    className="text-primary-default cursor-pointer"
                                />
                            </button>

                        </div>
                    </div>
                </div>

                {/* Overlay */}
                {isOpen && (
                    <div
                        className="md:hidden fixed inset-0 bg-black/40 z-40"
                        onClick={() => setIsOpen(false)}
                    />
                )}

                <div
                    className={`md:hidden fixed top-0 right-0 h-full w-72 bg-background-1 z-50 shadow-lg transform transition-transform duration-300
                               ${isOpen ? "translate-x-0" : "translate-x-full"}`}
                >
                    {/* Close Button */}
                    <div className="flex justify-end p-3 border-b gap-2.5">
                        <SearchField value={searchPhrase}
                                     placeHolder="متن جست و جو"
                                     onChange={(e) => setSearchPhrase(e.target.value)}
                                     onClear={() => setSearchPhrase("")}
                        ></SearchField>
                        <button onClick={() => setIsOpen(false)}>
                            <Icon path={mdiClose} size={1} className="text-text-6"/>
                        </button>
                    </div>

                    {/* Menu Items */}
                    <nav className="flex flex-col gap-6 p-6 text-sm font-medium text-text-6">
                        <Link href="/">صفحه اصلی</Link>
                        <Link href="/restaurants">رستوران‌ها</Link>
                        <Link href="/loginRegister">ثبت نام</Link>
                        <Link href="/aboutUs">درباره ما</Link>
                        <Link href="/contactUs">تماس با ما</Link>
                    </nav>
                </div>
            </div>
        </header>
    )
}