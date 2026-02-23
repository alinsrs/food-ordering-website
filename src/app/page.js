"use client";

import { useState } from "react";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import OTPInput from "@/components/inputs/OTPInput";
import LoginFlow from "@/components/login/LoginFlow";

export default function LandingPage() {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [SearchPhrase, setSearchPhrase] = useState("");
    const [otp, setOtp] = useState("");


    return (
    <div>


        <Footer></Footer>
    </div>
  );
}
