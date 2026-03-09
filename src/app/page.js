"use client";

import {useEffect, useState} from "react";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import OTPInput from "@/components/inputs/OTPInput";
import LoginFlow from "@/components/login/LoginFlow";
import Modal from "@/components/Modal";
import FoodGrid1 from "@/components/cards/FoodGrid1";
import FoodCategoryGrid1 from "@/components/cards/FoodCategoryGrid1";

export default function LandingPage() {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [SearchPhrase, setSearchPhrase] = useState("");
    const [otp, setOtp] = useState("");
    const [authOpen, setAuthOpen] = useState(false);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) setIsAuthenticated(true);
    }, []);



    return (
        <div className="max-w-480 mx-auto">
            <Header onAccountClick={() => setAuthOpen(true)} isAuthenticated={isAuthenticated}></Header>

            <div className="w-[80%] mx-auto pb-10">
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <FoodCategoryGrid1></FoodCategoryGrid1>
                    <FoodCategoryGrid1></FoodCategoryGrid1>
                    <FoodCategoryGrid1></FoodCategoryGrid1>
                    <FoodCategoryGrid1></FoodCategoryGrid1>
                    <FoodGrid1></FoodGrid1>
                    <FoodGrid1></FoodGrid1>
                    <FoodGrid1></FoodGrid1>
                    <FoodGrid1></FoodGrid1>
                </div>
            </div>

            <Modal
                isOpen={authOpen}
                onClose={() => {
                    setAuthOpen(false)
                }}
                title="ورود"
                className="max-w-md"
            >
                <LoginFlow setIsAuthenticated={setIsAuthenticated} setAuthOpen={setAuthOpen}></LoginFlow>
            </Modal>
            <Footer></Footer>
        </div>
    );
}
