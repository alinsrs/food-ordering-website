"use client";

import {useEffect, useState} from "react";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import LoginFlow from "@/components/login/LoginFlow";
import Modal from "@/components/Modal";

export default function LayoutClientWrapper({children}) {

    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [authOpen, setAuthOpen] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            setIsAuthenticated(true);
        } else {
            setIsAuthenticated(false);
        }
    }, []);

    return (
        <div className="min-h-screen flex flex-col gap-5">
            <Header
                isAuthenticated={isAuthenticated}
                onAccountClick={() => setAuthOpen(true)}
                setAuthOpen={setAuthOpen}/>


            <main>

                {children}

            </main>

            <Footer/>

            <Modal
                isOpen={authOpen}
                onClose={() => {
                    setAuthOpen(false);
                }}
                title="ورود"
                className="max-w-md"
            >
                <LoginFlow
                    setIsAuthenticated={setIsAuthenticated}
                    setAuthOpen={setAuthOpen}
                />
            </Modal>
        </div>
    )
}