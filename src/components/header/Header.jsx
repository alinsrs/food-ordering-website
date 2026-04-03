"use client";

import {useEffect, useState} from "react";
import Link from "next/link";


import Icon from "@mdi/react";
import {mdiMagnify, mdiCartOutline, mdiAccountOutline, mdiMenu, mdiClose} from '@mdi/js';


import SearchField from "@/components/inputs/SearchField";


export default function Header({onAccountClick, isAuthenticated, setAuthOpen}) {

    const [isOpen, setIsOpen] = useState(false);
    const [searchPhrase, setSearchPhrase] = useState("");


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
                    <nav id="menuContainer" className="hidden md:flex">
                        <ul className="flex items-center gap-6">
                            <li className="text-text-6 font-medium hover:text-primary-hover hover:font-bold text-sm">
                                <Link href="/" className="cursor-pointer">صفحه اصلی</Link></li>
                            <li className="text-text-6 font-medium hover:text-primary-hover hover:font-bold text-sm">
                                <Link href="/restaurants" className="cursor-pointer">رستوران‌ها</Link></li>
                            <li className="text-text-6 font-medium hover:text-primary-hover hover:font-bold text-sm">
                                <Link href="/loginRegister" className="cursor-pointer">ثبت نام</Link></li>
                            <li className="text-text-6 font-medium hover:text-primary-hover hover:font-bold text-sm">
                                <Link href="/aboutUs" className="cursor-pointer">درباره ما</Link></li>
                            <li className="text-text-6 font-medium hover:text-primary-hover hover:font-bold text-sm">
                                <Link href="/contactUs" className="cursor-pointer">تماس با ما</Link></li>
                        </ul>
                    </nav>

                    {/*icons : login, search, cart*/}
                    <div id="actionsContainer" className="flex items-center justify-end gap-4">
                        <div className="hidden md:flex p-1.5 min-w-4 bg-primary-default/20 rounded-md">
                            <Icon path={mdiMagnify} size={0.9} className="text-primary-default cursor-pointer"/>
                        </div>
                        <div className="flex p-1.5 min-w-4 bg-primary-default/20 rounded-md">

                            <Icon path={mdiCartOutline} size={0.9} className="text-primary-default cursor-pointer"/>
                        </div>
                        <div className="flex p-1.5 min-w-4 aspect-square bg-primary-default/20 rounded-md">
                            {isAuthenticated && <Link href="/user">
                                <Icon
                                    path={mdiAccountOutline}
                                    size={0.9}
                                    className="text-primary-default cursor-pointer"
                                />
                            </Link>}

                            {!isAuthenticated && (<button onClick={() => {
                                    onAccountClick(true);
                            }}>
                                <Icon
                                    path={mdiAccountOutline}
                                    size={0.9}
                                    className="text-primary-default cursor-pointer"
                                />
                            </button>)}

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