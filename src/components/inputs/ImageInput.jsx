"use client";

import {useRef} from "react";
import Icon from "@mdi/react";
import {mdiImagePlusOutline} from "@mdi/js";
import {getUrl} from "@/lib/helper";

export default function ImageInput({name, preview, onChange}) {
    const inputRef = useRef(null);

    const handleChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const url = URL.createObjectURL(file);

        onChange({
            target: {
                name,
                file,
                preview: url
            }
        });
    };

    const clearImage = (e) => {
        e.preventDefault();

        if (inputRef.current) {
            inputRef.current.value = "";
        }

        onChange({
            target: {
                name,
                file: null,
                preview: null
            }
        });
    };

    return (
        <div className="flex flex-col items-center gap-4 text-text-5">

            <label
                className="relative cursor-pointer bg-background-3 text-text-6 p-1 mx-auto rounded-md hover:bg-background-2 transition">

                <input
                    ref={inputRef}
                    type="file"
                    name={name}
                    accept="image/*"
                    onChange={handleChange}
                    className="hidden"
                />

                {!preview && (
                    <Icon path={mdiImagePlusOutline} size={3}/>
                )}

                {preview && (
                    <>
                        <img
                            src={
                                preview
                                    ? preview.startsWith("blob:")
                                        ? preview
                                        : getUrl(preview)
                                    : ""
                            }
                            alt="preview"
                            className="w-28 aspect-square object-cover rounded-md border border-background-3"
                        />


                        <button
                            type="button"
                            onClick={clearImage}
                            className="absolute -top-2 -right-2 bg-red-500 text-white cursor-pointer w-6 h-6 rounded-full flex items-center justify-center text-sm shadow-md hover:bg-red-600"
                        >
                            ✕
                        </button>
                    </>
                )}
            </label>

            <span>
                برای {preview ? " تغییر " : " اضافه کردن "} تصویر ضربه بزنید.
            </span>

        </div>
    );
}
