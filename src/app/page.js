"use client";

import { useState } from "react";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import OTPInput from "@/components/inputs/OTPInput";
import LoginFlow from "@/components/login/LoginFlow";
import Modal from "@/components/Modal";

export default function LandingPage() {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [SearchPhrase, setSearchPhrase] = useState("");
    const [otp, setOtp] = useState("");
    const [authOpen, setAuthOpen] = useState(false);


    return (
    <div>
        <Header onAccountClick={() => setAuthOpen(true)}></Header>

        <Modal
            isOpen={authOpen}
            onClose={() => setAuthOpen(false)}
            title="ورود"
            className="max-w-md"
        >
           <LoginFlow></LoginFlow>
        </Modal>
        <Footer></Footer>
    </div>
  );
}
