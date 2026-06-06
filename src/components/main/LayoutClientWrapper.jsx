"use client";

import {useEffect, useState} from "react";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import LoginFlow from "@/components/login/LoginFlow";
import Modal from "@/components/Modal";
import {usePathname} from "next/navigation";

export default function LayoutClientWrapper({children}) {

    const [authOpen, setAuthOpen] = useState(false);
    const currentPath = usePathname();


    return (
        <div className="min-h-screen flex flex-col gap-5">

            {!currentPath.includes('admin') && !currentPath.includes('seller') && <Header
                setAuthOpen={setAuthOpen}/>}

            <main>
                {children}
            </main>

            {!currentPath.includes('admin') && !currentPath.includes('seller') && <Footer/>}

            <Modal
                isOpen={authOpen}
                onClose={() => {
                    setAuthOpen(false);
                }}
                title="ورود"
                className="max-w-md"
            >
                <LoginFlow
                    setAuthOpen={setAuthOpen}
                />
            </Modal>
        </div>
    )
}