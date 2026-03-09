"use client";

import { useState } from "react";
import Icon from "@mdi/react";
import {mdiAccountOutline} from "@mdi/js";

export default function ImageInput({name}) {
    const [image, setImage] = useState(null);

    const handleChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setImage(URL.createObjectURL(file));
    };

    return (
        <div className="flex flex-col items-center justify-center gap-1">

            {/* Upload Button */}
            <label className="cursor-pointer bg-gray-200 hover:bg-gray-300 p-1 rounded-full">
                {!image && (
                <Icon path={mdiAccountOutline} size={3} className="text-text-1"/> )}
                {image && (
                    <img
                        src={image}
                        alt="Thumbnail"
                        className="w-26 aspect-square object-cover rounded-full border"
                    />
                )}
                <input
                    type="file"
                    name={name}
                    accept="image/*"
                    onChange={handleChange}
                    className="hidden"
                />
            </label>

            <label className="text-xs font-medium text-text-5">
                برای آپلود تصویر ضربه بزنید.
            </label>
        </div>
    );
}