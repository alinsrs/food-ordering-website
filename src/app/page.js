"use client";

import {useState} from "react";

import FoodGrid1 from "@/components/cards/FoodGrid1";
import FoodCategoryGrid1 from "@/components/cards/FoodCategoryGrid1";
import FloatingTextInput from "@/components/inputs/FloatingTextInput";
import FloatingTextAreaInput from "@/components/inputs/FloatingTextAreaInput";

export default function LandingPage() {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [SearchPhrase, setSearchPhrase] = useState("");
    const [otp, setOtp] = useState("");


    return (
        <div className="max-w-480 mx-auto">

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
        </div>
    );
}
